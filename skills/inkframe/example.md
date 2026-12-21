# Inkframe worked example

## Run the bundled renderer check

The sample scene draws an orange ball along an arc. Use it to check playback, frame stepping and encoding before replacing the scene with original artwork for your clip.

Open [scripts/player.html](scripts/player.html) from the extracted skill folder. Play through the sample, seek to the last frame and step backward. The player should show 24 frames.

For MP4 encoding, copy `scripts/` to a fresh working directory. From that copy, save the following as `sample-spec.json`.

```json
{"width":320,"height":180,"frames":24,"fps":24,"audio":false}
```

With Node.js, Python 3.10+, FFmpeg with libx264 and ffprobe available, run:

```sh
npm install --no-save @napi-rs/canvas@0.1.100
node render.cjs scene.js sample-spec.json sample.mp4
python film.py sample.mp4 sample-report.json sample-spec.json
```

Expect 320 × 180 pixels, 24 frames at 24 fps, one second of video and zero audio channels. Inspect those fields in the report, then watch the result. The sample checks the rendering path. A reference-based production also needs source comparison and artwork review.

## Plan an approach shot

This synthetic fixture describes an imagined clip for practicing the shot ledger. The positions and timing below are illustrative. There is no source footage or finished film for this fixture.

> Redraw the attached four-second clip as a cinematic comic at the source cadence. Keep the continuous approach to the print-shop window, the exact storefront lettering and the moment the operator raises a hand. Preserve the supplied sound.

Assume a 96-frame clip at 24 fps. Track a foreground mullion, the near corner of the sign and the distant counter to check parallax and continuity. The frame spans below are consecutive parts of one camera move.

| Frames | Camera and action | Review anchor |
| --- | --- | --- |
| [0, 32) | Move toward the glass as the sign resolves. | Keep the sign attached to the frame and match the exact text visible in the supplied clip. |
| [32, 64) | Let the mullion pass out of view and settle focus on the operator. | Scrub before, during and after the pass for sudden changes in position or scale. |
| [64, 96) | Continue the move as the operator raises a hand. | Track the hand's launch, highest point and settling, then compare the corresponding sound cue. |

For a real source, replace the assumed frame count and spans with measurements. Deliver the rendered MP4, review player and measured export details after checking the actual files.
