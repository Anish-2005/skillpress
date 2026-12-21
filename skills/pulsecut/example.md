# Field example

## The missed train

A commuter repeatedly folds a ticket. At the final refrain they unfold it to reveal a handwritten address, let the train go and walk back. The fold connects the two shots.

| Frames at 24 fps | Visual change | Sound |
|---|---|---|
| 0–95 | Ticket creases under the thumb | Rustle on pickup |
| 96–311 | Train enters behind a stationary hand | Wheels join bass |
| 312–503 | Fingers open, address becomes legible | Hold across the vocal |
| 504–671 | Train leaves, commuter turns back | Steps replace wheels |
| 672–719 | Empty platform and departing shadow | Preserve last decay |

For 720 fully drawn frames numbered from zero and a verified source start of 12 seconds:

```sh
ffmpeg -n -framerate 24 -i frames/%06d.png -ss 12 -t 30 -i song.wav -map 0:v -map 1:a -t 30 -c:v libx264 -pix_fmt yuv420p -crf 16 -c:a aac -movflags +faststart film.mp4
ffprobe -v error -count_frames -show_streams film.mp4
```

When a requested excerpt exceeds the track, preserve available music and state the shortfall. Do not silently loop it.
