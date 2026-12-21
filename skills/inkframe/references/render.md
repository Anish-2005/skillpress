# Render and verification guide

Use a fresh work directory. Copy the scripts folder into it. Run the commands below from that copy. Use Python 3.10+, FFmpeg with ffprobe and libx264, Node.js and the Canvas package. Review code before execution. The renderer executes the scene module, so use trusted, locally authored code only.

## Ingest

```sh
python film.py input.mp4 source.json
ffmpeg -v error -i input.mp4 -vf "fps=2,scale=180:-2,tile=5x4" sheet-%03d.jpg
ffmpeg -v error -i input.mp4 -vf "select=between(n\\,30\\,38)" -vsync 0 detail-%03d.png
```

Replace example frame numbers with measured ranges. For each decoded frame source.json records presentation time, mean luma change and brightness on a 48×48 proxy. Large changes are candidates for cuts. Small changes can hide an eyelid or text. Inspect detailed crops manually. Examine runs of near-zero change for freezes and unexpected black frames. Analyse audio independently.

Use displayed orientation after rotation. Preserve source aspect ratio, cadence and duration. If 4K requested use 2160 × 3840 for 9:16 or 3840 × 2160 for 16:9. For other ratios fit without stretching. Use rational frame rates such as "30000/1001". For variable timestamps map actions by presentation time. The bundled writer emits constant cadence only. Use a timestamp-aware muxer if exact variable timing is required, otherwise state any conversion and compare drift at each cut.

## Build

```sh
npm install --no-save @napi-rs/canvas@0.1.100
```

Replace the example block in scene.js. The moving ball is a plumbing test only. Return W, H, N, numeric F, track, ready and synchronous drawFrame(i). Resolve ready after assets and fonts load. Implement separate asset loaders for browser and Node if required. Paint the entire canvas each call and reset transforms. Seeking straight to frame 80 must produce the same result as playing through frame 80. Use the same fonts in both environments. Set track to a browser-playable audio data URL or a local filename. Pass a matching full-length mix to the encoder.

Write spec.json for this production. Example only:

```json
{"width":2160,"height":3840,"fps":30,"frames":1083,"audio":true,"channels":2}
```

For a synchronized source with equal start times and matching duration, extract the audio as below. If there is an offset, trim or pad the working mix to preserve the original relationship. A silent project uses audio false and omits the mix argument.

```sh
ffmpeg -v error -i input.mp4 -map 0:a:0 -ar 48000 -c:a pcm_s24le mix.wav
node render.cjs scene.js spec.json master.mp4 mix.wav
python film.py master.mp4 actual.json spec.json
ffmpeg -i master.mp4 -vn -af ebur128=peak=true -f null -
```

The encoder refuses to replace an existing output. Use a new filename for repairs. For extensive 3D work use a suitable renderer and pass the final MP4 through the same checks. For long jobs cache deterministic shot renders and assemble without a second lossy video encode. Never reduce final resolution silently.

## Delivery check

The verifier tests geometry, count, cadence, duration and requested audio presence, length and start. It cannot judge fidelity, actual audible content, lettering or anatomical quality. Review the moving result at normal speed, then step through problem spans. Check for audio drift at beginning, middle and end. For an HTML file inline scene.js in place of its script tag and embed assets including browser-compatible audio, or package all relative files together. Open offline, play, pause, step backward and forward, seek to the final frame and restart. Compare at least three frames against the MP4. If browser playback drops frames or fonts differ, prefer the encoded master for visual review.
