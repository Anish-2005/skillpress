import json, sys
from pathlib import Path


def diff(a,b):
    absent = object()
    return sorted(k for k in a.keys() | b.keys() if a.get(k,absent)!=b.get(k,absent))


def check(trace):
    events = trace['events']
    cp = trace['checkpoint']
    ids = [e['id'] for e in events]
    if len(ids)!=len(set(ids)) or any(not isinstance(i,str) or not i for i in ids):
        raise ValueError('Invalid event IDs')
    cut = ids.index(cp['after'])+1
    baseline = {}
    for event in events[:cut]:
        baseline.update(event['patch'])
    resumed = cp['state'].copy()
    first = diff(baseline,resumed)
    for event in events[cut:]:
        baseline.update(event['patch'])
        resumed.update(event['patch'])
    return {'after':cp['after'],'snapshot_diff':first,'final_diff':diff(baseline,resumed)}


if __name__=='__main__':
    result = check(json.loads(Path(sys.argv[1]).read_text(encoding='utf8')))
    print(json.dumps(result))
    sys.exit(int(bool(result['snapshot_diff'])))
