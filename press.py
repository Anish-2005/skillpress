"""Skillpress • Python 3.10+, standard library only."""
import argparse
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SKILLS = ROOT / 'skills'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def slug(name):
    require(len(name) <= 64 and re.fullmatch('[a-z0-9]+(-[a-z0-9]+)*', name), f'Invalid skill name {name!r}')
    return name


def scaffold(name, category):
    folder = SKILLS / slug(name)
    folder.mkdir()
    (folder / 'SKILL.md').write_text(f'''---
name: {name}
description: "TODO describe the result, input and trigger"
---

# {name.replace('-', ' ').title()}

## Method

TODO supply concrete steps, boundaries and failure handling.

## Deliverable

TODO specify the output and verification.
''', encoding='utf8')
    save(folder / 'review.json', dict(category=category, version='0.1.0', status='draft',
         cases=[dict(kind=k, prompt='TODO', checks=['TODO', 'TODO']) for k in ('normal','edge','exclude')]))


def save(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False)+'\n', encoding='utf8')


def inspect(folder):
    name = slug(folder.name)
    require(folder.is_dir() and not folder.is_symlink() and not any(p.is_symlink() for p in folder.rglob('*')), 'Expected a directory with no symlinks')
    doc = (folder / 'SKILL.md').read_text(encoding='utf8')
    match = re.fullmatch(r'---\nname: ([\w-]+)\ndescription: ("[^\n]+")\n---\n(.+)', doc, re.S)
    # Parse the description separately so quoted prose in the body stays untouched.
    require(match and match[1] == name, 'Use the scaffold header and match the folder name')
    desc = json.loads(match[2])
    require(20 <= len(desc) <= 1024 and all(x in doc for x in ('## Method','## Deliverable')), 'Missing instructions or invalid description')
    raw = (folder / 'review.json').read_text(encoding='utf8')
    meta = json.loads(raw)
    require('TODO' not in doc+raw, 'Complete all TODOs')
    slug(meta['category'])
    require(re.fullmatch(r'\d+\.\d+\.\d+', meta['version']), 'Expected x.y.z version')
    require(meta['status'] in ('draft','candidate','verified','retired'), 'Invalid status')
    cases = meta['cases']
    require({'normal','edge','exclude'} <= {c['kind'] for c in cases}, 'Missing case type')
    for c in cases:
        checks = c['checks']
        require(c['prompt'].strip() and isinstance(checks,list) and len(set(checks))>=2 and all(s.strip() for s in checks), 'Each case needs a prompt and two distinct checks')
    if meta['status']=='verified':
        evidence = (folder/'EVIDENCE.md').read_text(encoding='utf8')
        require(len(evidence.strip())>120 and meta['version'] in evidence, 'Document results for this version')
    return dict(name=name, description=desc, **{k:meta[k] for k in ('category','status','version')})


def entries():
    result = []
    for folder in sorted(SKILLS.iterdir()):
        try:
            result.append(inspect(folder))
        except (ValueError, TypeError, KeyError, OSError, AttributeError) as error:
            raise ValueError(f'{folder.name}: {error}') from error
    return result


def catalog(rows):
    lines = ['# Skillpress / Index', '', 'Generated with `python press.py index`. See [review rules](docs/PLAN.md).']
    for status in ('verified','candidate','draft','retired'):
        group = [r for r in rows if r['status']==status]
        if group:
            lines.extend(['', '## '+status.title(), ''])
        for r in group:
            n = r['name']
            lines.append(f"- [{n}](skills/{n}/SKILL.md) · {r['category']} · v{r['version']} — {r['description']}")
    return '\n'.join(lines)+'\n'


def main():
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest='action', required=True)
    new = sub.add_parser('new')
    new.add_argument('name', type=slug)
    new.add_argument('category',type=slug)
    for cmd in ('check','index'):
        sub.add_parser(cmd)
    export = sub.add_parser('export')
    export.add_argument('name', type=slug)
    export.add_argument('destination',type=Path)
    export.add_argument('--preview',action='store_true')
    args = parser.parse_args()
    if args.action == 'new':
        return scaffold(args.name,args.category)
    if args.action == 'export':
        source = SKILLS / args.name
        row = inspect(source)
        require(row['status']=='verified' or (args.preview and row['status']=='candidate'), 'Export requires verified status or --preview for candidates')
        dest = args.destination.resolve()/args.name
        require(not dest.is_relative_to(SKILLS.resolve()), 'Choose a destination outside skills/')
        shutil.copytree(source,dest,ignore=shutil.ignore_patterns('review.json','EVIDENCE.md','__pycache__','.env*','.git'))
        print(dest)
        return
    rows = entries()
    path = ROOT/'CATALOG.md'
    if args.action == 'index':
        path.write_text(catalog(rows), encoding='utf8')
    else:
        require(path.read_text(encoding='utf8')==catalog(rows), 'Stale catalog. Run python press.py index')
    print(f'{len(rows)} skills checked')


if __name__=='__main__':
    try:
        main()
    except (ValueError,OSError) as error:
        raise SystemExit(str(error))
