# Skillpress

**Crafted workflows. Exceptional outputs.**

Skillpress is Anish Seth's collection of portable AI agent skills, drawn from hands-on engineering and creative work. Each skill packages a decision process, usage instructions, and the resources needed to carry out the workflow.

[Live site](https://skillpress-umber.vercel.app/) · [Browse the source catalog](CATALOG.md) · [Evaluation guide](docs/PLAN.md) · [Deployment guide](DEPLOYMENT.md) · [Anish Seth](https://anishseth.in)

## Start with a skill

| Skill | Use it for | Included resources |
| --- | --- | --- |
| [Inkframe](skills/inkframe/SKILL.md) | Redrawing reference footage as a cinematic motion comic | Canvas renderer, player, and frame scanner |
| [Pulsecut](skills/pulsecut/SKILL.md) | Making an original short film around a piece of music | Audio cue analyzer and shot ledger |
| [Shipbrief](skills/shipbrief/SKILL.md) | Preparing a product idea for engineering implementation | Handoff blueprint and package checker |
| [Rewind](skills/rewind/SKILL.md) | Tracing divergence after an agent resumes from a checkpoint | Offline state comparison and trace fixture |
| [Writeguard](skills/writeguard/SKILL.md) | Designing review and recovery for consequential tool actions | Approval model and synthetic cases |
| [Nightpress](skills/nightpress/SKILL.md) | Turning engineering notes into editorial PDFs | Theme tokens and playbook example |
| [Framebind](skills/framebind/SKILL.md) | Combining portraits under consistent photographic conditions | Reference checklist and print example |
| [Launchrail](skills/launchrail/SKILL.md) | Taking an existing repo through testing and release preparation | Service probe and release rehearsal |
| [Stillform](skills/stillform/SKILL.md) | Improving a responsive frontend with verified interaction behavior | Theme tokens, contrast checker, and interaction review |

The current entries are candidates. Review each skill's prerequisites and evaluation cases before relying on its outputs.

## Install a skill

Download a skill ZIP from its page on the site, or export a folder from a local checkout with Python 3.10 or newer.

~~~sh
python press.py export pulsecut dist --preview
~~~

Extract or export to a fresh destination. Keep the whole folder together. If your agent supports skill folders, use the location documented by that agent. Otherwise, share the folder as project files and ask the agent to read `SKILL.md` alongside the input material.

> Use Pulsecut on this track. Pick a strong 30-second passage, storyboard an original sequence, and deliver the render and timing notes.

Pulsecut's audio helper uses NumPy and FFmpeg. Inkframe has a separate [renderer setup guide](skills/inkframe/references/render.md).

## Run the website

Use Node.js 22.18 or newer and npm.

~~~sh
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000). Run `npm run build` and then `npm start` to serve the production build locally. Both dev and build generate the downloads from the public skills.

| Path | Purpose |
| --- | --- |
| `app/`, `components/` | App Router pages and site UI |
| `skills/` | Authoritative instructions, metadata, and resources |
| `lib/`, `scripts/` | Filesystem discovery, validation, and archive generation |
| `public/downloads/` | Generated ZIPs |
| `docs/`, `press.py`, `tests/` | Evaluation documentation, collection tooling, and tests |

## Contribute a workflow

~~~sh
python press.py new my-skill engineering
python press.py index
python press.py check
~~~

Describe the workflow's triggers, inputs, decisions, outputs, dependencies, limitations, and quality checks. Add review cases and a sanitized example. Put optional website metadata and the explicit `publicFiles` list in the skill's `metadata.json`. The site discovers candidate and verified skills without page code changes. Record meaningful collection updates in [the changelog metadata](app/changelog/releases.ts).

Run the checks before opening a pull request.

~~~sh
python -m pip install numpy
python -m unittest discover -s tests -v
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
~~~

Use the [evaluation guide](docs/PLAN.md) for evidence requirements before promoting a skill. Repository checks verify structural and functional behavior. The candidate evaluation measures the quality of agent outputs.
