import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]/'skills'


def helper(path):
    spec=importlib.util.spec_from_file_location('helper',ROOT/path)
    module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class Collection(unittest.TestCase):
    def test_replay(self):
        check=helper('rewind/replay.py').check
        trace=json.loads((ROOT/'rewind/example.md').read_text(encoding='utf8').split('```json')[1].split('```')[0])
        self.assertEqual(check(trace)['snapshot_diff'],['receipt'])
        trace['events'].append(dict(id='e3',patch={'receipt':'next'}))
        self.assertEqual(check(trace)['final_diff'],[])
        self.assertEqual(check(trace)['snapshot_diff'],['receipt'])
        trace['checkpoint']['state']['receipt']='r1'
        self.assertFalse(check(trace)['snapshot_diff'])
        trace['events'].append(trace['events'][0])
        with self.assertRaises(ValueError):
            check(trace)

    def test_handoff(self):
        verify=helper('shipbrief/verify.py').verify
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)
            with self.assertRaises(ValueError):
                verify(p)
            (p/'specs').mkdir()
            for row in (ROOT/'shipbrief/blueprint.md').read_text().splitlines():
                if row.startswith('| ') and '.' in row.split('|')[1]:
                    (p/row.split('|')[1].strip()).write_text('fixture')
            (p/'fixtures.json').write_text('[{"id":"1"}]')
            self.assertEqual(verify(p),1)
            (p/'fixtures.json').write_text('[{"id":"1"},{"id":"1"}]')
            with self.assertRaises(ValueError):
                verify(p)

    @unittest.skipUnless(importlib.util.find_spec('numpy'),'Requires numpy')
    def test_audio(self):
        import numpy as np
        analyze=helper('pulsecut/cues.py').analyze
        x=np.zeros(32000)
        with self.assertRaises(ValueError):
            analyze(x,1)
        x[20000:20200]=1
        self.assertEqual(analyze(x,1)['start_seconds'],1)
        self.assertTrue(any(abs(t-.25)<.03 for t in analyze(x,1)['local_onsets']))
        with self.assertRaises(ValueError):
            analyze(x,3)

    def test_approval(self):
        self.assertEqual(helper("writeguard/model.py").verify(),6)

    def test_assets(self):
        for f in ROOT.rglob('*.json'):
            json.loads(f.read_text(encoding='utf8'))
        for folder in ROOT.iterdir():
            if folder.name!='inkframe' and (folder/'SKILL.md').exists():
                if 'example.md' in (folder/'SKILL.md').read_text(encoding='utf8'):
                    self.assertTrue((folder/'example.md').exists())
