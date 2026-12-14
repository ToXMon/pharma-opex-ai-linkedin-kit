"""Synthesize minimalist Swiss-instrument UI sound effects for DemoToWorkflowMotion."""
import argparse
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 48000


def normalize_stereo(audio: np.ndarray, peak_db: float = -1.5) -> np.ndarray:
    if audio.ndim == 1:
        audio = np.stack([audio, audio], axis=-1)
    peak = np.max(np.abs(audio))
    if peak > 0:
        target = 10 ** (peak_db / 20.0)
        audio = np.tanh(audio / peak * 1.1)
        audio = audio / np.max(np.abs(audio)) * target
    return (audio * 32767).astype(np.int16)


def write_wav(path: Path, stereo: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    wavfile.write(str(path), SR, normalize_stereo(stereo))
    print(f"Wrote {path} ({len(stereo) / SR:.2f}s)")


def make_tick(seed: int = 1, freq: float = 1180.0, dur: float = 0.14) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    env = np.exp(-t * 36.0)
    tone = np.sin(2 * np.pi * (freq * np.exp(-t * 4.0)) * t) * env
    click = rng.normal(0, 1, n)
    sos = butter(2, [2200, 6500], btype="bandpass", fs=SR, output="sos")
    click = sosfilt(sos, click) * np.exp(-t * 140.0) * 0.35
    sig = tone * 0.75 + click
    return np.stack([sig, sig * 0.96], axis=-1)


def make_zero_alert(seed: int = 2, dur: float = 0.34) -> np.ndarray:
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    p1 = np.sin(2 * np.pi * 310.0 * t) * np.exp(-t * 18.0)
    t2 = np.maximum(0.0, t - 0.11)
    p2 = (t >= 0.11) * np.sin(2 * np.pi * 245.0 * t2) * np.exp(-t2 * 16.0)
    sig = (p1 * 0.65 + p2 * 0.85)
    return np.stack([sig, sig], axis=-1)


def make_whoosh(seed: int = 3, dur: float = 0.42) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = rng.normal(0, 1, n)
    sos_low = butter(2, [350, 1800], btype="bandpass", fs=SR, output="sos")
    sos_hi = butter(2, [1200, 4200], btype="bandpass", fs=SR, output="sos")
    low = sosfilt(sos_low, noise)
    hi = sosfilt(sos_hi, noise)
    blend = np.sin(np.pi * t / dur)
    env = np.sin(np.pi * t / dur) ** 1.8
    sig = (low * (1 - 0.5 * blend) + hi * 0.5 * blend) * env
    pan_l = np.cos(0.5 * np.pi * (0.25 + 0.5 * t / dur))
    pan_r = np.sin(0.5 * np.pi * (0.25 + 0.5 * t / dur))
    return np.stack([sig * pan_l, sig * pan_r], axis=-1)


def make_demo_spark(seed: int = 4, dur: float = 0.95) -> np.ndarray:
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    # Clean ascending fifth: D5 (587.33 Hz) -> A5 (880 Hz) + soft octave shimmer
    n1 = np.sin(2 * np.pi * 587.33 * t) * np.exp(-t * 5.2)
    t2 = np.maximum(0.0, t - 0.12)
    n2 = (t >= 0.12) * (
        np.sin(2 * np.pi * 880.0 * t2) * 0.8
        + np.sin(2 * np.pi * 1760.0 * t2) * 0.18
    ) * np.exp(-t2 * 3.8)
    sig = n1 * 0.6 + n2 * 0.85
    fade = np.minimum(1.0, t / 0.01) * np.minimum(1.0, (dur - t) / 0.08)
    sig *= fade
    return np.stack([sig * 0.95, sig], axis=-1)


def make_resolve(seed: int = 5, dur: float = 1.1) -> np.ndarray:
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    # Warm minimalist major 9th resolve (D4, A4, F#5, E5)
    freqs = [293.66, 440.0, 587.33, 659.25]
    weights = [0.45, 0.35, 0.30, 0.20]
    sig = np.zeros(n)
    for f, w in zip(freqs, weights):
        sig += w * np.sin(2 * np.pi * f * t) * np.exp(-t * 2.8)
    fade = np.minimum(1.0, t / 0.025) * np.minimum(1.0, (dur - t) / 0.15)
    sig *= fade
    return np.stack([sig, sig * 0.97], axis=-1)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--version", default="v1")
    args = parser.parse_args()
    out_dir = Path("assets/sfx")
    v = args.version
    write_wav(out_dir / f"ui_tick_{v}.wav", make_tick(seed=101))
    write_wav(out_dir / f"ui_tick_hi_{v}.wav", make_tick(seed=102, freq=1480.0))
    write_wav(out_dir / f"ui_zero_alert_{v}.wav", make_zero_alert(seed=103))
    write_wav(out_dir / f"ui_whoosh_{v}.wav", make_whoosh(seed=104))
    write_wav(out_dir / f"ui_demo_spark_{v}.wav", make_demo_spark(seed=105))
    write_wav(out_dir / f"ui_resolve_{v}.wav", make_resolve(seed=106))


if __name__ == "__main__":
    main()
