import unittest
from threading import Thread
from http.server import BaseHTTPRequestHandler, HTTPServer
from test_collection import helper, ROOT


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response({'/':200,'/ready':204,'/redirect':302}.get(self.path,503))
        if self.path == '/redirect':
            self.send_header('Location','/')
        self.end_headers()

    def log_message(self,*args):
        pass


class LaunchDesign(unittest.TestCase):
    def test_local_services(self):
        probe=helper('launchrail/local_probe.py').probe
        with HTTPServer(('127.0.0.1',0), Handler) as server:
            t=Thread(target=server.serve_forever,daemon=True)
            t.start()
            try:
                origin='http://127.0.0.1:'+str(server.server_port)
                for path, expected in [('/',200),('/ready',204),('/redirect',302),('/failed',503)]:
                    self.assertEqual(probe(origin+path),expected)
            finally:
                server.shutdown()
                t.join()

    def test_reject_nonlocal(self):
        probe=helper('launchrail/local_probe.py').probe
        for url in ['https://example.org:443/', 'file:///tmp/test','http://127.0.0.1:80/?q=x']:
            with self.assertRaises(ValueError):
                probe(url)

    def test_palette(self):
        m=helper('stillform/contrast.py')
        css=(ROOT/'stillform/tokens.css').read_text()
        self.assertAlmostEqual(m.ratio('#000000','#FFFFFF'),21)
        self.assertEqual(len(m.check(css)),30)
        self.assertTrue(all(row[-1] for row in m.check(css)))
        self.assertFalse(all(row[-1] for row in m.check(css.replace('#172027','#FFFFFF'))))
