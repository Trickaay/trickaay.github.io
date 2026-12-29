Optional personal question recordings go in this folder!

To add your own voice for any question:
1. Record a short clip (WAV, MP3, M4A, or OGG) named `<question-id>.<ext>`
   For example: `ov-what.wav`, `dra-shift.mp3`, `rel-shadow.m4a`.
   See `VOICE_RECORDING_LIST.md` in the parent folder for all 22 IDs and exact scripts.
2. Run:
      py -3 -I -B tools\generate_sticks_audio.py --scan-only
   (or without --scan-only to regenerate any changed Sticks Piper lines too).
   That updates `site/audio-manifest.json` so your visitor avatar (`You`) automatically
   speaks your recorded question before Sticks answers!
