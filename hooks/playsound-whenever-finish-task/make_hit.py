#!/usr/bin/env python3
"""Generate hit.wav, a single anime-style punch. Run again after editing."""

import math
import random
import struct
import wave
from pathlib import Path

RATE = 44100
LENGTH = 0.7  # seconds


def main():
    random.seed(1)  # same file on every run
    samples = []
    low = 0.0

    for i in range(int(RATE * LENGTH)):
        t = i / RATE
        noise = random.uniform(-1, 1)
        low += 0.12 * (noise - low)  # low-pass filtered noise

        # Sharp crack at the moment of impact
        crack = (noise - low) * math.exp(-t / 0.012)
        # Deep thud: sine dropping from 220 Hz to 45 Hz
        phase = 2 * math.pi * (45 * t + 175 * 0.035 * (1 - math.exp(-t / 0.035)))
        thud = math.sin(phase) * math.exp(-t / 0.14)
        # Rushing air after the hit
        rush = low * (1 - math.exp(-t / 0.02)) * math.exp(-t / 0.18)

        # tanh overdrives the mix so it hits harder without clipping
        samples.append(math.tanh(2.5 * (0.9 * crack + thud + 1.4 * rush)))

    fade = int(0.05 * RATE)  # avoid a click at the end
    for i in range(fade):
        samples[-fade + i] *= 1 - (i + 1) / fade

    frames = b"".join(struct.pack("<h", int(s * 0.95 * 32767)) for s in samples)
    with wave.open(str(Path(__file__).with_name("hit.wav")), "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes(frames)


if __name__ == "__main__":
    main()
