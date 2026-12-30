# Terraform Control (web)

An editor and preset library for the Wampler Terraform modulation pedal that runs in the browser, on a computer or an
Android phone. Nothing to install, and it works offline once you have opened it.
Sister to [Iridium Control](https://github.com/jonsolberg/strymoniridiumcontrol) and
[MD-200 Control](https://github.com/jonsolberg/BossMD200-Control).

**[Open the editor](https://jonsolberg.github.io/wamplerterraformcontrol/)**

> Independent hobby project, not affiliated with Wampler Pedals.

<p align="center"><img src="docs/web-editor.webp" width="100%" alt="The editor: the pedal and the preset library"></p>
<p align="center">
  <img src="docs/phone-pedal.webp" width="30%" alt="On a phone: the pedal">
  <img src="docs/phone-settings.webp" width="30%" alt="On a phone: settings and MIDI clock">
  <img src="docs/phone-presets.webp" width="30%" alt="On a phone: the preset library">
</p>

## What you need

- Terraform firmware from October 2023 or newer. Older firmware only reacts to Program Change and tap tempo. To
  check, hold BYPASS while powering on: the LED turns red if you have the latest firmware.
- A USB MIDI interface connected to the pedal's MIDI IN, a 3.5 mm TRS mini jack, through a TRS-to-5-pin MIDI adapter.
  Wampler doesn't say whether it is Type A or Type B.
- Chrome, Edge or Opera on a computer, or Chrome on Android. On a phone, plug the USB MIDI interface in through a USB
  OTG adapter.

The Terraform only receives MIDI, so the editor can't read the pedal's knobs; it shows what it last sent.
On a phone, choose *Add to Home screen* in the browser menu to use it like an app.

## Features

- Laid out like the pedal: effect dial, RATE, DEPTH, BLEND, VARIABLE and VOLUME, routing, footswitches and LEDs
- All 11 effects, with the knobs explained for each, plus phaser feedback and rotary speed
- Tempo in BPM, tap tempo, all 15 subdivisions, expression and MIDI clock
- 128-slot preset library: green is stored in the pedal, amber only in the editor
- Guided save into the pedal, since it can't enter save mode over MIDI
- Import, export and backup

## MIDI used

From Wampler's *Terraform User Guide Addendum 1* (October 2023).

| CC | Function | CC | Function |
|---|---|---|---|
| 1 | Bypass (0 off, 127 on) | 11 | Subdivision 0–14 |
| 2 | Effect 0–10 | 12 / 13 | Mod period in ms, high / low 7 bits |
| 3 | Rate | 81 | Tap tempo |
| 4 | Depth | 84 | Right footswitch: tap (0) / preset step (127) |
| 5 | Variable | 85 | Routing: normal (0) / pre-post (127) |
| 6 | Blend | 99 | Follow MIDI clock |
| 7 | Volume | 100 | Expression pedal |
| 8 | Phaser feedback | PC 0–127 | Recall preset (save, in save mode) |
| 9 | Rotary fast (0) / slow (127) | F8/FA/FC | MIDI clock, start, stop |

Effect numbers: 0 Auto Wah, 1 Envelope Filter, 2 Flanger, 3 Phaser, 4 Uni-Vibe, 5 Rotary,
6 Auto Swell, 7 Tremolo, 8 Harmonic Tremolo, 9 Chorus, 10 Dimension.

## Support

Terraform Control is free, open source and has no ads. If you find it useful, you can
[support me on Ko-fi](https://ko-fi.com/jonsolberg) ❤️

[![Support me on Ko-fi](https://img.shields.io/badge/Ko--fi-support%20me-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/jonsolberg)

## License

Copyright © 2026 Jon Solberg

This program is free software: you can redistribute it and/or modify it under the terms of the
GNU General Public License as published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without
even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
[GNU General Public License](LICENSE) for more details.
