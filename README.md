# Skillpress

Nine agent skills for creative production and software engineering. Each folder contains directions, review prompts and a worked example or production reference.

## Choose a starting point

| Skill | Example request | Included material |
|---|---|---|
| [Inkframe](skills/inkframe/SKILL.md) | Redraw this uploaded clip as a motion comic. Keep the camera movement and original timing. | Canvas renderer, player and frame scanner |
| [Pulsecut](skills/pulsecut/SKILL.md) | Turn this song into a 30-second original story. Pick the strongest passage and render the film. | Audio cue analyzer and shot ledger |
| [Shipbrief](skills/shipbrief/SKILL.md) | Package this product idea for a coding agent. Include a working prototype and keep it to one deployment. | Handoff blueprint and file checker |
| [Rewind](skills/rewind/SKILL.md) | Find what went missing when this agent resumed from a checkpoint. | Offline state comparison and trace fixture |
| [Writeguard](skills/writeguard/SKILL.md) | Design a review step that survives duplicate approvals and lost receipts. | Six synthetic cases and a decision model |
| [Nightpress](skills/nightpress/SKILL.md) | Turn these engineering notes into a dark, diagram-led LinkedIn PDF. | Theme tokens and five-page example |
| [Framebind](skills/framebind/SKILL.md) | Combine these portraits under consistent light while preserving individual features. | Reference checklist and A4 print example |

## Full-stack and frontend work

| Skill | Example request | Included material |
|---|---|---|
| [Launchrail](skills/launchrail/SKILL.md) | Improve this existing app end to end. Run the frontend and API locally for me to test. Push small verified changes to my feature branch. | Local service probe and release rehearsal |
| [Stillform](skills/stillform/SKILL.md) | Redesign this dashboard around its main task. Keep it minimal and professional, preserve behavior and check mobile and desktop. | Scoped light and dark CSS tokens, contrast checker and interaction review |

Use Launchrail for implementation and release work. Pair it with Stillform when the interface needs a deeper redesign. Use Shipbrief when the intended output is a handoff.

## Use a skill

Give a capable agent the selected folder and the input files mentioned in your request. For tools supporting skill directories, copy the whole folder to their skills location. Start with the corresponding example request above. These are workflows for agents. They rely on suitable execution, art, editing and rendering tools. Running Inkframe's sample scene alone produces a test ball.

For an isolated copy, run the following from the repository root with Python 3.10 or newer.

```sh
python press.py export pulsecut dist --preview
```

Replace pulsecut with any folder name. The exporter skips review metadata and refuses to overwrite existing destinations. Pulsecut uses NumPy and FFmpeg. Inkframe has [its own setup guide](skills/inkframe/references/render.md). The remaining bundled Python helpers use the standard library.

## Review and extend

All nine entries are candidates. [Catalog](CATALOG.md) · [Evaluation guide](docs/PLAN.md)

```sh
python -m pip install numpy
python press.py check
python -m unittest discover -s tests -v
```

Create a draft with `python press.py new my-skill engineering`. Complete the instructions and cases, then regenerate the catalog with `python press.py index`. Use only sanitized fixtures.
