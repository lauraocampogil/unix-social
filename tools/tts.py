"""Voice-over with Kokoro (open source, Apache-2.0, free, runs offline on CPU) — same engine as GoodPush.
   python3 tools/tts.py <out_dir> "segment 1" "segment 2" ...
Writes <out_dir>/vo-<i>.wav per segment and prints JSON [{file, duration}].
Models (~120 MB, downloaded once from GitHub) live in tools/.tts/."""
import json, os, re, sys, urllib.request
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.tts')
BASE = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
FILES = ['kokoro-v1.0.int8.onnx', 'voices-v1.0.bin']
VOICE = os.environ.get('TTS_VOICE_FR', 'ff_siwis')
SPEED = float(os.environ.get('TTS_SPEED', '1.08'))

# How some words should sound in French (the model reads letters literally otherwise).
SAY = {
    r'\bChatGPT\b': 'Tchatte GPT', r'\bGPT\b': 'G P T', r'\bIA\b': 'I A', r'\bSEO\b': 'S E O', r'\bGEO\b': 'G E O',
    r'\bUnix\b': 'Iounix', r'\bunixcreativestudio\.com\b': 'unix creative studio point com', r'\bUX\b': 'U X',
    r'\bpov\b': 'P O V', r'\bAwwwards\b': 'Awards', r'\bok\b': 'oké', r'%': ' pour cent', r'€': ' euros',
}

def clean(t):
    t = t.replace('’', "'").replace('«', '').replace('»', '').replace('\n', ' ').replace('·', ',')
    t = re.sub(r'[\U0001F300-\U0001FAFF☀-➿]', '', t)  # emojis
    for k, v in SAY.items(): t = re.sub(k, v, t)
    return re.sub(r'\s+', ' ', t).strip()

def models():
    os.makedirs(HERE, exist_ok=True)
    for f in FILES:
        p = os.path.join(HERE, f)
        if not os.path.exists(p): urllib.request.urlretrieve(BASE + f, p)
    return [os.path.join(HERE, f) for f in FILES]

def main():
    out, segs = sys.argv[1], sys.argv[2:]
    os.makedirs(out, exist_ok=True)
    k = Kokoro(*models())
    res = []
    for i, text in enumerate(segs):
        s, sr = k.create(clean(text), voice=VOICE, speed=SPEED, lang='fr-fr')
        s = s.astype(np.float32)
        idx = np.where(np.abs(s) > 0.01)[0]  # trim silence so the timing stays tight
        if len(idx): s = s[max(0, idx[0] - int(0.02 * sr)): idx[-1] + int(0.06 * sr)]
        f = os.path.join(out, f'vo-{i}.wav')
        sf.write(f, s, sr)
        res.append({'file': f, 'duration': round(len(s) / sr, 3)})
    print(json.dumps(res))

if __name__ == '__main__':
    main()
