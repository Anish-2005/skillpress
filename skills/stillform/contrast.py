"""Check the two scoped hex palettes in tokens.css. No browser or CSS cascade simulation."""
from pathlib import Path
import re
import sys


def luminance(color):
    values = [int(color[i:i+2], 16)/255 for i in (1, 3, 5)]
    linear = [v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in values]
    return sum(v*w for v, w in zip(linear, (.2126, .7152, .0722)))


def ratio(a, b):
    lo, hi = sorted([luminance(a), luminance(b)])
    return (hi+.05)/(lo+.05)


def check(css):
    results = []
    for selector in ['.sf', '.sf[data-theme="dark"]']:
        block = re.search(re.escape(selector)+r'\s*\{([^}]+)\}', css)
        if not block:
            raise ValueError('Missing '+selector)
        palette = dict(re.findall(r'--sf-([a-z-]+):\s*(#[a-fA-F0-9]{6})\s*;', block[1]))
        pairs = [(a, b, 3 if a in ('control','focus') else 4.5)
                 for a in ('text','muted','accent','error','success','control','focus')
                 for b in ('surface','bg')]
        for a, b, limit in pairs+[('on-accent','accent',4.5)]:
            value = ratio(palette[a], palette[b])
            results.append((selector, a, b, value, value >= limit))
    return results


if __name__ == '__main__':
    file = Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name('tokens.css')
    rows = check(file.read_text(encoding='utf8'))
    for selector, a, b, value, ok in rows:
        print(selector, a, b, round(value, 2), 'pass' if ok else 'fail')
    sys.exit(int(any(not row[-1] for row in rows)))
