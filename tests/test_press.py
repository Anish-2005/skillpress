import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class PressTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        repo = Path(__file__).resolve().parents[1]
        shutil.copy(repo/'press.py', self.root)
        shutil.copytree(repo/'skills', self.root/'skills')
        self.skill = self.root/'skills'/'inkframe'
        self.review = self.skill/'review.json'
        self.meta = json.loads(self.review.read_text(encoding='utf8'))
        self.meta['status'] = 'candidate'
        self.write()

    def write(self):
        self.review.write_text(json.dumps(self.meta))

    def call(self,*args,ok=True):
        result = subprocess.run([sys.executable,'press.py',*args],cwd=self.root,capture_output=True)
        self.assertEqual(result.returncode==0,ok,result.stderr)

    def test_catalog(self):
        self.call('index')
        self.call('check')
        self.meta['version']='1.2.3'
        self.write()
        self.call('check',ok=False)

    def test_draft(self):
        self.call('new','test-skill','creative')
        self.assertTrue((self.root/'skills/test-skill/SKILL.md').is_file())
        self.call('index',ok=False)
        self.call('new','test-skill','creative',ok=False)

    def test_path(self):
        self.call('new','../bad','creative',ok=False)

    def test_export(self):
        args = ('export','inkframe','dist')
        self.call(*args,ok=False)
        self.call(*args,'--preview')
        out = self.root/'dist/inkframe'
        self.assertTrue((out/'SKILL.md').is_file())
        self.assertFalse((out/'review.json').exists())
        self.call(*args,'--preview',ok=False)

    def test_evidence(self):
        self.meta['status']='verified'
        self.write()
        (self.skill/'EVIDENCE.md').unlink(missing_ok=True)
        self.call('index',ok=False)
        (self.skill/'EVIDENCE.md').write_text(self.meta['version']+' synthetic fixture '*10)
        self.call('export','inkframe','dist')

    def test_cases(self):
        self.meta['cases']=[]
        self.write()
        self.call('index',ok=False)
