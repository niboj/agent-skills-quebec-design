#!/usr/bin/env python3
"""Fetch an original page and extract main content as clean text for conversion to markdown."""
import re, html, sys, urllib.request

def main_content(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        s = r.read().decode('utf-8', 'replace')
    m = re.search(r'<main.*?</main>', s, re.DOTALL | re.IGNORECASE)
    if not m:
        return None, s[:2000]
    main = m.group(0)
    main = re.sub(r'<script.*?</script>', '', main, flags=re.DOTALL | re.IGNORECASE)
    main = re.sub(r'<style.*?</style>', '', main, flags=re.DOTALL | re.IGNORECASE)
    main = re.sub(r'<noscript.*?</noscript>', '', main, flags=re.DOTALL | re.IGNORECASE)
    return main, None

def strip_tags(main):
    main = re.sub(r'<br\s*/?>', '\n', main, flags=re.IGNORECASE)
    main = re.sub(r'</(p|div|h1|h2|h3|h4|h5|h6|li|ul|ol|tr|table|section|article|blockquote)>', '\n', main, flags=re.IGNORECASE)
    main = re.sub(r'<li[^>]*>', '- ', main, flags=re.IGNORECASE)
    main = re.sub(r'</tr>', '\n', main, flags=re.IGNORECASE)
    main = re.sub(r'</t[dh]>', ' | ', main, flags=re.IGNORECASE)
    main = re.sub(r'<[^>]+>', '', main)
    main = html.unescape(main)
    lines = [l.strip() for l in main.split('\n')]
    lines = [l for l in lines if l]
    out = []
    for l in lines:
        if out and out[-1] == l:
            continue
        out.append(l)
    return out

if __name__ == '__main__':
    url = sys.argv[1]
    main, err = main_content(url)
    if err:
        print('NO_MAIN_FOUND', err)
        sys.exit(1)
    print('\n'.join(strip_tags(main)))
