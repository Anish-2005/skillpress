# Skillpress / 01
## Inkframe

A single agent skill for turning supplied footage into a freshly illustrated motion comic. It directs an agent through shot analysis, animation, sound, export and review in one request.

[Open the skill](skills/inkframe/SKILL.md) · [Direction](skills/inkframe/references/direction.md) · [Rendering](skills/inkframe/references/render.md)

### Start here

Extract this repository. Give an agent with file access and code execution the entire `skills/inkframe/` folder and attach the original clip. Include any required artwork, replacement text or unusual sound choices in the same message. For an agent that accepts skill directories, copy that folder into its skills location. No account settings are changed by unzipping.

> Use Inkframe on the attached clip. Rebuild it as a cinematic 4K motion comic. Keep the original camera, cuts, acting and audio. Deliver the MP4 and HTML player.

For the closest match, add a sentence with the exact words for any sign or end card you want changed. The agent handles internal previews and corrections. Original scene drawing requires an agent capable of producing art and writing animation code. Running the sample by itself renders a bouncing ball.

### Maintain the repository

```sh
python press.py check
python -m unittest discover -s tests -v
python press.py export inkframe dist --preview
```

The Python checks cover repository structure. The export creates a clean skill folder. See [evaluation](docs/PLAN.md) before marking this candidate verified.
