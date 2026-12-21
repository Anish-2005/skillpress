import json
from pathlib import Path
import sys


def verify(root):
    required = 'README.md STARTER-PROMPT.md DEPLOY.md specs/product.md specs/interface.md specs/engineering.md specs/qa.md fixtures.json prototype.html'
    for name in required.split():
        path = root/name
        if not path.is_file() or not path.read_text(encoding='utf8').strip():
            raise ValueError('Missing or empty '+name)
    records = json.loads((root/'fixtures.json').read_text(encoding='utf8'))
    if not isinstance(records,list) or not records:
        raise ValueError('Expected non-empty fixture list')
    ids = [r['id'] for r in records]
    if not all(isinstance(i,str) and i.strip() for i in ids) or len(ids)!=len(set(ids)):
        raise ValueError('Invalid fixture IDs')
    return len(ids)


if __name__=='__main__':
    print(verify(Path(sys.argv[1])), 'distinct fixture IDs. Check interactions separately.')
