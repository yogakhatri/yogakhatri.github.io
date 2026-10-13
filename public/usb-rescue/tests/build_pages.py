#!/usr/bin/env python3
"""Generate GitHub Pages-ready .html siblings of Markdown sources.
Requires `python -m pip install mistune` for contributors only; visitors require nothing.
Only repository-authored files are passed into this renderer. JS-free output.
"""
from __future__ import annotations
from pathlib import Path
import html
import re

try:
    import mistune
except ImportError as ex:
    raise SystemExit('Build dependency: python3 -m pip install mistune') from ex

ROOT = Path(__file__).resolve().parents[1]
MD = mistune.create_markdown(escape=True, plugins=['table','strikethrough','url','task_lists'])
HEAD_RE = re.compile(r'<h([1-6])>(.*?)</h\1>', re.I | re.S)
HREF_RE = re.compile(r'href="([^"]+)"')
TAG_RE = re.compile(r'<[^>]+>')

def slug(s: str) -> str:
    clean = html.unescape(TAG_RE.sub('', s)).lower().strip()
    clean = re.sub(r'[^\w\s-]', '', clean, flags=re.UNICODE)
    return re.sub(r'[-\s]+', '-', clean).strip('-')

def render(path: Path):
    relative = path.relative_to(ROOT)
    depth = len(relative.parts)-1
    to_root = '../'*depth
    body = MD(path.read_text(encoding='utf-8'))
    used = set()
    def heading(m):
        title = m.group(2)
        s = slug(title) or 'section'
        label=s
        counter=1
        while label in used:
            label=f'{s}-{counter}';counter+=1
        used.add(label)
        return f'<h{m.group(1)} id="{html.escape(label,quote=True)}">{title}</h{m.group(1)}>'
    body = HEAD_RE.sub(heading,body)
    def redirect(m):
        target=html.unescape(m.group(1))
        if target.startswith(('http://','https://','mailto:','#','data:')): return m.group(0)
        before, sep, frag=target.partition('#')
        if before.endswith('.md'):
            before = before[:-3] + '.html'
        return 'href="'+html.escape(before+(sep+frag if sep else ''),quote=True)+'"'
    body=HREF_RE.sub(redirect,body)
    title_match=re.search(r'<h1[^>]*>(.*?)</h1>',body,re.S)
    title=html.unescape(TAG_RE.sub('',title_match.group(1))) if title_match else path.stem
    webpage=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="theme-color" content="#0b1220"/><title>{html.escape(title)} · USB Rescue</title><link rel="stylesheet" href="{to_root}assets/docs.css"/></head><body><a class="skip" href="#content">Skip to content</a><header><nav><a class="brand" href="{to_root}index.html">◈ USB Rescue</a><span>FREE · OPEN SOURCE</span></nav></header><main id="content"><div class="breadcrumbs"><a href="{to_root}index.html">← Guided wizard</a> <a href="{to_root}README.html">All issues</a></div><article>{body}</article><footer>Check disk identity before any repair. Only use advanced tools for the exact matching controller. <a href="{to_root}SECURITY.md">Security</a> · <a href="{to_root}docs/10-sources.html">Sources</a>.</footer></main></body></html>'''
    dest=path.with_suffix('.html')
    dest.write_text(webpage,encoding='utf-8')
    return dest

if __name__=='__main__':
    files= [ROOT/'README.md',*sorted((ROOT/'docs').rglob('*.md')),ROOT/'software/README.md',ROOT/'CONTRIBUTING.md',ROOT/'SECURITY.md']
    for file in files: render(file)
    print(f'Generated {len(files)} static HTML pages from Markdown')
