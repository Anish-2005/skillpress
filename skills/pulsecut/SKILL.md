---
name: pulsecut
description: "Direct and render an original story reel from supplied music, timed lyrics or an audio excerpt. Use when the song drives new scenes. Route redraws of existing footage to Inkframe."
---

# Pulsecut

## Method

1. Establish the source of timing. Preserve an explicit interval, lyric or drop. If the user supplies only words, plan provisional pacing and label it silent unless audio is genuinely available. If sync to a specific missing track is essential, request the file once. Use original subjects or assets provided by the user.
2. Run `python cues.py song.mp3 30 > cues.json` with Python, NumPy and FFmpeg. The number is requested seconds. Inspect the recommended window and nearby alternatives. Listen when possible. The script ranks energy, onset contrast and a late lift. Its transients are suggestions, not confirmed beats or lyric boundaries. Move the window to keep entire phrases. Preserve requested start time even when another interval scores higher.
3. Write a one-sentence story with a cause, a visible choice and a consequence. Select a recurring object whose meaning changes. Assign each musical phrase an action. A repeated line must change camera distance, point of view or stakes. Let one important motion carry over a beat. Avoid cutting on every detected peak.
4. Convert local seconds to frame boundaries once with round(t × fps). Use contiguous [start,end) spans. Snap a flexible boundary to a nearby attack only within 80 ms, never across a fixed lyric or through a key gesture. Reserve the final held image before budgeting the buildup.
5. Build a cast and location sheet. Draw distinct key poses with in-betweens or stage geometry in 3D. Animate weight transfer, contact, light and secondary movement. Keep camera direction consistent across adjacent shots. Use a renderer available in the environment. Render short proof clips around the hardest two transitions and inspect them before finishing.
6. Assemble numbered frames with FFmpeg using the recipe in example.md. Compare the first downbeat, central turn and ending in the encoded output. Check cadence, aspect, clipping and the tail. Correct internally. Never substitute a waveform or slideshow for requested animation.

## Deliverable

For a film request return the playable MP4, measured runtime and selected song interval. For planning requests provide a frame ledger and audio cues. Distinguish estimated timings and concrete render limitations.

Read [the worked example](example.md) for a calibration case. Treat its values as examples. Use the user's actual material for the result.
