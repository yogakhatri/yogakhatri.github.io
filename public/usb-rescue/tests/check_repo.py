#!/usr/bin/env python3
"""Static repository and link checks; does not touch block devices."""
from __future__ import annotations
from pathlib import Path
from urllib.parse import unquote, urlsplit
from html.parser import HTMLParser
import re, subprocess, json, sys, argparse
ROOT=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser(description=__doc__)
args.add_argument('--site-root',type=Path,help='Built host root for portfolio navigation links')
site_root=args.parse_args().site_root
if site_root:site_root=site_root.resolve()
class Anchors(HTMLParser):
    def __init__(self):super().__init__();self.links=[];self.ids=set()
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if tag=='a' and 'href' in d:self.links.append(d['href'])
        if 'id' in d:self.ids.add(d['id'])
errors=[];num=0
for path in ROOT.rglob('*.html'):
    p=Anchors()
    try:p.feed(path.read_text(encoding='utf8'))
    except Exception as e:errors.append(f'html parse {path}: {e}');continue
    for link in p.links:
        if link.startswith(('http://','https://','mailto:','data:','javascript:')):continue
        base,_,fragment=link.partition('#')
        if base.startswith('/'):
            # Host navigation lies outside the standalone USB source tree.
            # The portfolio checker validates it; --site-root also checks it here.
            if not site_root:continue
            target=(site_root/unquote(base).lstrip('/')).resolve()
            if target.is_dir():target=target/'index.html'
        else:target=(path.parent/unquote(base)).resolve() if base else path.resolve()
        if not target.exists():errors.append(f'{path.relative_to(ROOT)} => missing {link}')
        elif fragment and target.suffix=='.html':
            p2=Anchors();p2.feed(target.read_text(encoding='utf8'))
            if fragment not in p2.ids:errors.append(f'{path.relative_to(ROOT)} => missing anchor {link}')
        num+=1
for need in ['write-protection.html','assets/write-protection.js','assets/write-protection.css','docs/repair-coverage-audit.md','index.html','README.md','assets/styles.css','assets/wizard.js','docs/quick-start.md','docs/decision-tree.md','.nojekyll']:
    if not (ROOT/need).exists():errors.append(f'missing required: {need}')
issues=list((ROOT/'docs/issues').glob('*.md'))
if len(issues)!=22:errors.append(f'expected 22 issue guides, got {len(issues)}')
for p in issues:
    text=p.read_text(encoding='utf8')
    required = ['## Stage A', '## Stage B', '## Stage C', '## Stage D', '## Stage E', 'IS918MPTool_GA_230908C'] if p.name == 'write-protected.md' else ['## 🪟 Windows','## 🍎 macOS','## 🐧 Linux','## If not fixed','## Do **not**']
    for token in required:
        if token not in text:errors.append(f'{p.name} missing {token}')
for p in (ROOT/'scripts').rglob('*.sh'):
    if subprocess.run(['bash','-n',str(p)]).returncode:errors.append(f'bash -n failed: {p}')
r=subprocess.run(['node','--check',str(ROOT/'assets/wizard.js')],capture_output=True,text=True)
r2=subprocess.run(['node','--check',str(ROOT/'assets/write-protection.js')],capture_output=True,text=True)
if r2.returncode:errors.append(f'Write Protection JS syntax: {r2.stderr}')
if r.returncode:errors.append(f'JS syntax: {r.stderr}')
json.loads((ROOT/'software/manifest.example.json').read_text(encoding='utf8'))
print(f'Checked {len(list(ROOT.rglob("*.html")))} HTML pages, {num} internal links, {len(issues)} symptom walkthroughs, scripts and manifest.')
if errors:
    print('ERRORS:')
    for e in errors:print(' -',e)
    sys.exit(1)
print('PASS: all static checks')
