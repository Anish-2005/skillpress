"""Offline teaching model. No provider calls or durable storage."""
import json
from pathlib import Path


def simulate(case):
    if case.get('revoked'):
        return {'expect':'blocked','new_writes':0}
    if 'lookup' in case:
        return {'expect':'reconciled' if case['lookup']=='matching' else 'hold','new_writes':0}
    if 'eligible' in case:
        # A sequential model of the required atomic claim invariant.
        claimed=set()
        for _ in range(case['eligible']):
            claimed.add('same-operation')
        return {'successful_claims':len(claimed),'new_writes':len(claimed)}
    if isinstance(case['requested'],list):
        ids=list(dict.fromkeys(i for i in case['requested'] if i in case['approved']))
        return {'dispatch':ids,'new_writes':len(ids)}
    if case['approved']!=case['requested']:
        return {'expect':'review_required','new_writes':0}
    raise ValueError('Unmodeled case')


def verify():
    cases=json.loads(Path(__file__).with_name('fixtures.json').read_text())
    for case in cases:
        result=simulate(case)
        if any(case[k]!=v for k,v in result.items()):
            raise ValueError(case['case'])
    return len(cases)


if __name__=='__main__':
    print(verify(),'offline scenarios matched')
