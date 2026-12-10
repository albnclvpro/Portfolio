import wave, numpy as np, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen import SCENES, TYPE_START, TYPE_RATE, SCENE_S
SR = 48000
total = SCENE_S * len(SCENES)
buf = np.zeros(int(SR * total))

def sq(f, dur, vol, duty=0.5):
    t = np.arange(int(SR * dur)) / SR
    w = np.where((t * f) % 1 < duty, 1.0, -1.0) * vol
    env = np.minimum(1, (dur - t) / dur * 4) * np.minimum(1, t / 0.003)
    return w * env

def add(at, sig):
    i = int(at * SR); buf[i:i + len(sig)] += sig[:len(buf) - i]

for si, sc in enumerate(SCENES):
    s0 = si * SCENE_S
    for j, f in enumerate((523, 659, 784, 1047)):
        add(s0 + j * 0.09, sq(f, 0.12, 0.18))
    n = 0
    for line in sc["lines"]:
        for ch in line:
            if ch != " ":
                add(s0 + TYPE_START + n / TYPE_RATE, sq(700 + (n % 3) * 90, 0.025, 0.06))
            n += 1
    if sc["stat"] is not None:
        for q in range(10):
            add(s0 + 2.5 + q * 0.18, sq(400 + q * 60, 0.05, 0.07))
buf = np.clip(buf, -1, 1)
pcm = (buf * 32000).astype("<i2")
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx.wav")
with wave.open(out, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print(out, total, "s")
