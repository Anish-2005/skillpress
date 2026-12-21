# Inkframe evaluation

Run the cases in skills/inkframe/review.json twice on fresh sessions with and without Inkframe. Use the same attachments, model and execution tools. Add an unseen sequence with a different subject, orientation and pace. Record results in a copy of REVIEW.md named EVIDENCE.md inside the skill. Include version, measured errors, examples of improved outcomes and whether the reviewer needed to send a correction.

Require all enabled checks to pass, correct exclusion and at least one improvement before changing candidate to verified. Treat source-pixel reuse for a redraw, missing shots, invented copy and unsupported render claims as failures. Re-run after changes. Regenerate CATALOG.md with `python press.py index`.
