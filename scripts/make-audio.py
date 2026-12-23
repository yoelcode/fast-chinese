"""
Records the voice of the app: one MP3 per Chinese text into public/audio/.

Words come from people. Audio-CMN (github.com/hugolpz/audio-cmn, CC BY-SA 4.0)
has native speakers saying every syllable and some 8,000 words; those clips are
only trimmed and evened out. The licence asks for credit, which Profile shows.

Sentences, and the words nobody recorded, come from Kokoro-82M-v1.1-zh (hexgrad,
Apache 2.0), an open model that runs on the processor. It is given the sounds of
our own reviewed pinyin instead of guessing them from the characters, so 行 is
xing or hang as the lesson says. It says sentences well, short words so-so and
lone syllables badly. So each text gets several takes, a speech recogniser that
has not seen the text (SenseVoice) listens to them, and the first take it
understands is kept. Texts it never understood are listed at the end: listen to
those yourself.

Setup, once, outside the repository:
    py -3.11 -m venv tts
    tts/Scripts/python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
    tts/Scripts/python -m pip install kokoro "misaki[zh]" soundfile lameenc scipy sherpa-onnx
    git clone --depth 1 https://github.com/hugolpz/audio-cmn

Run from the repository root:
    npx tsx scripts/audio-texts.ts > texts.json
    tts/Scripts/python scripts/make-audio.py texts.json audio-cmn           # only what is missing
    tts/Scripts/python scripts/make-audio.py texts.json audio-cmn --all     # everything again
    tts/Scripts/python scripts/make-audio.py texts.json audio-cmn --prune   # and delete unused clips

After recording existing texts again, raise AUDIO_VERSION in src/engine/clips.ts.
"""
import argparse
import json
import re
import sys
from collections import namedtuple
from pathlib import Path

import jieba
import lameenc
import numpy as np
import sherpa_onnx
import soundfile
import torch
from huggingface_hub import hf_hub_download
from kokoro import KModel, KPipeline
from misaki.zh_frontend import ZH_MAP
from pypinyin import lazy_pinyin
from pypinyin.contrib.tone_convert import to_finals, to_initials, to_tone3
from scipy.signal import resample_poly

sys.stdout.reconfigure(encoding="utf-8")

REPO = "hexgrad/Kokoro-82M-v1.1-zh"
# The first says everything; the second, only what the first cannot say clearly.
VOICES = ["zf_008", "zf_003"]
EARS = "csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17"
RATE = 24000
OUT = Path(__file__).resolve().parent.parent / "public" / "audio"
PUNCTUATION = {"。": ".", "，": ",", "！": "!", "？": "?", "、": ",", "：": ":", "；": ";", "…": "…", "—": "—"}


def is_han(ch):
    return "\u4e00" <= ch <= "\u9fff"


def clip_name(text):
    """Must match clipName in src/engine/clips.ts."""
    return "".join(f"{ord(ch):04x}" for ch in text.strip())


def sound(syllable, tone):
    """A pinyin syllable in the model's own alphabet: ni3 -> ㄋㄧ3."""
    s = syllable.lower()
    base = re.sub(r"\d", "", to_tone3(s))
    if base in ("ng", "n"):
        return ZH_MAP["n"] + str(tone)
    erhua = base.endswith("r") and base != "er"
    if erhua:
        base = base[:-1]
    initial = to_initials(base, strict=True)
    final = to_finals(base, strict=True, v_to_u=False)
    if final == "i" and initial in ("z", "c", "s"):
        final = "ii"
    elif final == "i" and initial in ("zh", "ch", "sh", "r"):
        final = "iii"
    if erhua and final == "e":  # 这儿 zher: the model writes it with the er sound
        final, erhua = "er", False
    if final not in ZH_MAP:
        raise ValueError(f"{syllable}: unknown final {final!r}")
    return (ZH_MAP[initial] if initial else "") + ZH_MAP[final] + ("R" if erhua else "") + str(tone)


def tone_of(syllable):
    digits = re.findall(r"\d", to_tone3(syllable.lower()))
    return int(digits[0]) if digits else 5


def phonemes(text, syllables):
    chars = [ch for ch in text if is_han(ch)]
    assert len(chars) == len(syllables), text
    tones = [tone_of(s) if s else None for s in syllables]
    # Which characters are followed by a pause: tone changes do not cross it.
    pause = []
    for i, ch in enumerate(text):
        if is_han(ch):
            pause.append(i + 1 < len(text) and not is_han(text[i + 1]))
    # A third tone before another third tone is said as a second.
    spoken = list(tones)
    real = [i for i, t in enumerate(tones) if t is not None]
    for a, b in zip(real, real[1:]):
        if tones[a] == 3 and tones[b] == 3 and not pause[a]:
            spoken[a] = 2
    out, k = "", 0
    for word in jieba.cut(text):
        if not is_han(word[0]):
            out += "".join(PUNCTUATION[ch] for ch in word)
            continue
        if out and out[-1] not in ".,!?:;…—":
            out += "/"
        elif out:
            out += " "
        for _ in word:
            if syllables[k]:
                out += sound(syllables[k], spoken[k])
            k += 1
    return out


def trim(audio):
    """Cuts the silence around the voice, keeps a breath of it, and evens out the volume."""
    hop = 240
    rms = np.array([np.sqrt(np.mean(audio[i : i + hop] ** 2)) for i in range(0, len(audio) - hop, hop)])
    loud = np.where(rms > max(0.004, rms.max() * 0.02))[0]
    start = max(0, loud[0] * hop - int(0.05 * RATE))
    end = min(len(audio), (loud[-1] + 1) * hop + int(0.12 * RATE))
    audio = audio[start:end].copy()
    fade = int(0.01 * RATE)
    audio[:fade] *= np.linspace(0, 1, fade)
    audio[-fade:] *= np.linspace(1, 0, fade)
    voice = audio[np.abs(audio) > 0.02]
    gain = min(0.11 / np.sqrt(np.mean(voice**2)), 0.95 / np.abs(audio).max())
    return audio * gain


def mp3(audio):
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(RATE)
    enc.set_channels(1)
    enc.set_quality(2)
    enc.silence()
    return bytes(enc.encode((audio * 32767).astype(np.int16).tobytes()) + enc.flush())


Take = namedtuple("Take", "speed lead_in full_stop")
# A comma phrase before a word steadies the voice; it is cut off afterwards.
LEAD_IN = "我3/ㄕ我1, "
SENTENCE_TAKES = [Take(speed, False, True) for speed in (0.9, 1.0, 1.1, 0.95, 1.05, 1.15)]
# Below 0.9 the model drawls short words until nobody understands them.
WORD_TAKES = [Take(1.0, False, True), Take(0.9, False, True), Take(1.0, False, False), Take(0.9, True, True), Take(1.0, True, True), Take(1.1, False, True)]


# Lone characters are taken from the word list, said by the same person as the
# words, except these. In some the word list is cut short or unclear, and in
# others the character has a second reading. The syllable list goes by pinyin.
BY_SYLLABLE = set("马很你来起手跑指转鬼楼满属哪怕太号左坐让爱岁活定糟疼早血傻" "行会谁还得都长只差")


# The artificial voice slurs these beyond recognition, and their two parts were recorded.
JOINED = {"星期一": ("星期", "一")}


def native_file(text, syllables, folder):
    """The recording of a word by a person, or None."""
    word = folder / "96k" / "hsk" / f"cmn-{text}.mp3"
    if len(text) == 1:
        syllable = folder / "64k" / "syllabs" / f"cmn-{to_tone3(syllables[0].lower()).replace('ü', 'v')}.mp3"
        options = [syllable, word] if text in BY_SYLLABLE else [word, syllable]
    else:
        options = [word]
    return next((f for f in options if f.exists()), None)


def joined(parts, folder):
    first, second = (native(folder / "96k" / "hsk" / f"cmn-{part}.mp3") for part in parts)
    return trim(np.concatenate([first[: -int(0.1 * RATE)], second]))


def native(file):
    audio, rate = soundfile.read(file, always_2d=True)
    common = np.gcd(rate, RATE)
    return trim(resample_poly(audio.mean(axis=1), RATE // common, rate // common))


class Voice:
    def __init__(self):
        self.pipeline = KPipeline(lang_code="z", repo_id=REPO, model=False)
        self.model = KModel(repo_id=REPO).eval()
        self.packs = [self.pipeline.load_voice(name) for name in VOICES]

    def say(self, text, syllables, take, speaker=0):
        words = phonemes(text, syllables)
        before = LEAD_IN if take.lead_in else ""
        after = "." if take.full_stop and words[-1] not in ".!?…" else ""
        ph = before + words + after
        with torch.no_grad():
            out = self.model(ph, self.packs[speaker][max(len(ph) - 1, 25)], take.speed, return_output=True)
        audio = out.audio.cpu().numpy()
        if before:
            # Where each sound starts; one frame is 600 samples, and the first is a start mark.
            at = np.concatenate([[0], np.cumsum(out.pred_dur.cpu().numpy())]) * 600
            first, last = 1 + len(before), 1 + len(before) + len(words)
            audio = audio[int(at[first] - min(0.06 * RATE, (at[first] - at[first - 1]) / 2)) : int(at[last] + 0.08 * RATE)]
        return trim(audio)


class Ears:
    """Writes down what it hears, without knowing what it should be."""

    def __init__(self):
        files = [hf_hub_download(EARS, f) for f in ("model.int8.onnx", "tokens.txt")]
        self.recognizer = sherpa_onnx.OfflineRecognizer.from_sense_voice(model=files[0], tokens=files[1], num_threads=4, language="zh")

    def hear(self, audio, wanted):
        """What it understood. Listens twice, with more and less silence around: a stray sound at the end often shows only once."""
        first = self.listen(audio, RATE // 5, RATE // 3)
        return first if first != wanted else self.listen(audio, RATE // 4, RATE)

    def listen(self, audio, before, after):
        stream = self.recognizer.create_stream()
        stream.accept_waveform(RATE, np.concatenate([np.zeros(before), audio, np.zeros(after)]).astype(np.float32))
        self.recognizer.decode_stream(stream)
        return letters(stream.result.text)


def letters(text):
    """The characters of a text. 他, 她 and 它 are said the same."""
    return re.sub("[她它]", "他", "".join(filter(is_han, text)))


def best_take(voice, ears, text, syllables):
    """The first take understood to the letter, or one that sounds the same. Second value: what was heard if neither."""
    wanted = letters(text)
    same_sound = first = heard = None
    takes = WORD_TAKES if all(map(is_han, text)) else SENTENCE_TAKES
    for speaker, take in [(s, take) for s in range(len(VOICES)) for take in takes]:
        if speaker and same_sound is not None:
            break
        audio = voice.say(text, syllables, take, speaker)
        got = ears.hear(audio, wanted)
        if got == wanted:
            return audio, None
        if first is None:
            first, heard = audio, got
        if same_sound is None and lazy_pinyin(got) == lazy_pinyin(wanted):
            same_sound = audio
    return (same_sound, None) if same_sound is not None else (first, heard)


def main():
    args = argparse.ArgumentParser()
    args.add_argument("texts")
    args.add_argument("native", help="folder of the audio-cmn repository")
    args.add_argument("--all", action="store_true")
    args.add_argument("--prune", action="store_true")
    opts = args.parse_args()
    texts = json.loads(Path(opts.texts).read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    todo = [t for t in texts if opts.all or not (OUT / f"{clip_name(t['text'])}.mp3").exists()]
    print(f"{len(texts)} texts, {len(todo)} to record")
    if todo:
        torch.manual_seed(1)
        voice, ears = Voice(), Ears()
        unclear = []
        for i, t in enumerate(todo, 1):
            file = native_file(t["text"], t["syllables"], Path(opts.native))
            if t["text"] in JOINED:
                audio = joined(JOINED[t["text"]], Path(opts.native))
            elif file:
                audio = native(file)
            else:
                audio, heard = best_take(voice, ears, t["text"], t["syllables"])
                if heard is not None:
                    unclear.append(f"{t['text']} (heard: {heard or 'nothing'})")
            (OUT / f"{clip_name(t['text'])}.mp3").write_bytes(mp3(audio))
            if i % 100 == 0:
                print(f"{i}/{len(todo)}", flush=True)
        print(f"{len(unclear)} not understood: {'; '.join(unclear)}")
    wanted = {f"{clip_name(t['text'])}.mp3" for t in texts}
    extra = [f for f in OUT.glob("*.mp3") if f.name not in wanted]
    if opts.prune:
        for f in extra:
            f.unlink()
    elif extra:
        print(f"{len(extra)} clips no longer used; --prune deletes them")


if __name__ == "__main__":
    main()
