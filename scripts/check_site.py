"""Check local references, duplicate IDs, and the downloadable resume without dependencies."""
from html.parser import HTMLParser
from pathlib import Path
import re

root = Path(__file__).resolve().parent.parent
class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = []
        self.errors = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                self.errors.append(f"Duplicate id: {attrs['id']}")
            self.ids.add(attrs['id'])
        for key in ('href', 'src'):
            if key in attrs:
                self.refs.append(attrs[key])

page = SiteParser()
page.feed((root / 'index.html').read_text())
for ref in page.refs:
    if ref.startswith('#'):
        if ref != '#' and ref[1:] not in page.ids:
            page.errors.append(f'Missing section: {ref}')
    elif not ref.startswith(('https:', 'http:', 'mailto:', 'data:')):
        if not (root / ref).is_file():
            page.errors.append(f'Missing local file: {ref}')
for ref in re.findall(r"url\(['\"]?([^)'\"]+)", (root / 'assets/portfolio/style.css').read_text()):
    if ref.startswith('#'):
        if ref[1:] not in page.ids:
            page.errors.append(f'Missing stylesheet fragment: {ref}')
    elif not ref.startswith(('https:', 'http:', 'data:')) and not (root / 'assets/portfolio' / ref).is_file():
        page.errors.append(f'Missing stylesheet asset: {ref}')
if '\u2014' in (root / 'index.html').read_text() or '\u2014' in (root / 'assets/portfolio/main.js').read_text():
    page.errors.append('An em dash remains in the portfolio copy')
resume = root / 'assets/portfolio/Deep-Gandhi-Resume.pdf'
if not resume.read_bytes().startswith(b'%PDF'):
    page.errors.append('Resume is not a valid PDF file')
if page.errors:
    raise SystemExit('\n'.join(page.errors))
print(f'Passed: {len(page.ids)} unique IDs, {len(page.refs)} references, and resume PDF.')
