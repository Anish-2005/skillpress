---
name: inkframe
description: "Rebuild an uploaded video as a newly drawn, frame-matched cinematic comic animation. Use for reference-driven animated remakes, smooth HTML Canvas films, graphic novel reels and rendered MP4s. Preserve shot order, camera movement, acting, lettering and audio. Skip simple filters, caption-only work and unrelated video analysis."
---

# Inkframe

## Method

Aim to deliver the finished movie in the first response. Do the drafts, comparisons and repairs internally. Use the supplied clip as a timing and staging reference. Generate the visible action anew. Never pass a filtered original, a sequence of posed stills or a camera zoom over a poster off as a redraw.

### 1. Establish the brief

Read the whole request, corrections, images and media. Identify the primary clip and mark the role of every other attachment (pose, costume, text, design or sound). Resolve by latest explicit instruction, then supplied detail reference for its assigned role, then source evidence, then conservative defaults. Ask once only for an indispensable missing input or an irreconcilable choice. If the clip is missing, request it. A shared transcript cannot supply its pixels.

Create a working record with dimensions, time base, frame count, rotation, cuts, continuous spans, character landmarks, visible strings, audio cues, and exact output names. Separate observed features from assumptions. Copy requested words verbatim into one string table used by all outputs. Inspect enlarged crops on several adjacent frames for lettering. Do not silently substitute a familiar brand, franchise or sequel for indistinct text. If uncertain leave the lettering naturally obscured and disclose it. Keep reference-specific names and effects out of unrelated films.

### 2. Measure before drawing

Follow [the rendering guide](references/render.md). Decode all video frames, collect presentation timestamps and measure changes. Inspect full-resolution frames at start, end, every cut ±2 frames, significant motion extrema and every key acting beat. Scan contact sheets across the entire clip and increase sampling around rapid motion, obscured details and ambiguous transitions. Distinguish a flash, a foreground wipe, a focus shift and a real cut by following persistent landmarks. Do not claim visual inspection of every frame from statistics alone.

Use zero-based half-open shot ranges. Check coverage from 0 to N with no gaps or overlaps. For each range record lens impression, horizon, vanishing point, camera path, subject position/scale/rotation, silhouette, foreground occluders, light direction, dialogue or sound and transition out. Track at least three landmarks across important moving shots. Mark no-cut spans explicitly. Record action onset, maximum and recovery separately. Read [direction notes](references/direction.md) before staging.

### 3. Draw and animate

Build an original model sheet for recurring subjects with front and oblique silhouettes, palette, material highlights and expression keys. Use available illustration tools for original art direction and detailed environment elements. For large viewpoint changes build true geometry, articulated poses or redrawn angles with in-betweens. Avoid warping a flat image to imitate bodily motion. Use Canvas paths, skeletal animation, WebGL or a 3D renderer as appropriate. Keep the HTML review and master on one timeline.

Choose three internal proof frames covering the hardest action, the closest facial view and the most demanding camera move. Inspect at delivery size. Reject generic geometric placeholders, missing anatomy, muddy shadows, unreadable decals and oversized glow. Refine the artwork before encoding the whole clip. Test a short moving section around each risk. A successful still does not establish good animation.

Write custom scene code for this film. Use absolute frame time, deterministic seeds and local shot time. Render all N frames individually. Keys may interpolate, but silhouettes, contact, gaze and perspective must evolve. Preserve motivated holds. No random redraw shimmer, frame skipping, repeated short loops or added edits to conceal difficult transitions. Never import source video frames as visible backgrounds, textures or character layers for a redraw.

### 4. Mix, compare and repair

Preserve source audio and offsets by default where provided and appropriate. Add sound design only if requested or clearly called for by the brief. Keep dialogue legible. Compare cue times with the encoded master. Check first and last sound, transients, stereo balance, clipping and silence. Never invent crowd reactions by default.

Compare source and draft side by side at matching timestamps. Check silhouettes and screen direction before texture. Target cut and key action alignment within one frame where measurable, landmark offsets within 3% of the respective dimension and subject scale within 5% at anchors. These are review targets, not measured results unless you actually tracked them. For continuous moves inspect intermediate frames for a position, scale, velocity or focus jump. Check titles against the string table character by character in the output. Repair the failing layer, rerender affected spans and verify the assembled file before delivery.

## Deliverable

Default to a playable MP4 and a portable HTML review player with scrubbing and single-frame stepping unless the user specifies otherwise. Prioritize the master. If exact Canvas parity is impractical, embed the finished MP4 in a labeled video player and disclose seek limitations. Include separate cover art or captions only when requested. Verify the files at the actual saved location. State measured resolution, frame count, frame rate, audio and material approximations briefly. If blocked, identify the missing input or render capability and provide the most useful completed work. Never report a plan, placeholder, preview upscale or failed encode as a finished master.

Use [the worked example](example.md) to test the bundled renderer or practice recording timing and continuity in a shot ledger.
