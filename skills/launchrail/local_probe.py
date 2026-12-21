"""GET explicitly provided loopback URLs. No proxy, cookies or redirects."""
import sys
from urllib.parse import urlsplit
from urllib.request import build_opener, ProxyHandler, HTTPRedirectHandler
from urllib.error import HTTPError


class DirectOnly(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def probe(url):
    u = urlsplit(url)
    if (u.scheme not in ('http', 'https') or u.hostname not in ('127.0.0.1', '::1')
            or u.username is not None or u.query or u.fragment or not u.port):
        raise ValueError('Use a numeric loopback URL with explicit port and no credentials, query or fragment')
    client = build_opener(ProxyHandler({}), DirectOnly())
    try:
        with client.open(url, timeout=5) as response:
            return response.status
    except HTTPError as error:
        error.close()
        return error.code


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit('Pass one or more loopback URLs with explicit ports')
    failed = False
    for i, url in enumerate(sys.argv[1:], 1):
        try:
            code = probe(url)
            print(i, code)
            failed |= not 200 <= code < 300
        except (OSError, ValueError) as error:
            print(i, type(error).__name__)
            failed = True
    sys.exit(int(failed))
