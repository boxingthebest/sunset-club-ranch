#!/usr/bin/env python3
"""Capture desktop and mobile screenshots of every public page for review.

Usage: screenshot-pages.py <base-url> <output-dir> [desktop|mobile|both]
"""
import os
import sys
from playwright.sync_api import sync_playwright

PAGES = ['', 'stay.html', 'book-direct.html', 'weddings.html', 'corporate.html',
         'festival-weekends.html', 'after-dark.html', 'vision-2027.html']
VIEWPORTS = {'desktop': (1440, 900), 'mobile': (390, 844)}


def main():
    base, out = sys.argv[1].rstrip('/'), sys.argv[2]
    which = sys.argv[3] if len(sys.argv) > 3 else 'both'
    os.makedirs(out, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path='/usr/bin/chromium',
                                    args=['--no-sandbox'])
        for mode in (VIEWPORTS if which == 'both' else [which]):
            w, h = VIEWPORTS[mode]
            ctx = browser.new_context(viewport={'width': w, 'height': h},
                                      device_scale_factor=1,
                                      reduced_motion='reduce')
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            page.on('requestfailed', lambda r: errors.append('FAILED ' + r.url))
            for path in PAGES:
                url = f'{base}/{path}'
                errors.clear()
                page.goto(url, wait_until='networkidle', timeout=60000)
                page.evaluate("""() => document.querySelectorAll('img[loading=lazy]')
                    .forEach(i => { i.loading = 'eager' })""")
                height = page.evaluate('document.body.scrollHeight')
                for y in range(0, height, 600):
                    page.evaluate(f'window.scrollTo(0, {y})')
                    page.wait_for_timeout(120)
                page.wait_for_timeout(800)
                page.evaluate("window.scrollTo(0, 0)")
                page.wait_for_timeout(600)
                name = (path or 'home').replace('.html', '')
                shot = os.path.join(out, f'{mode}-{name}.jpg')
                page.screenshot(path=shot, full_page=True, type='jpeg', quality=55)
                broken = page.evaluate("""() => [...document.images]
                    .filter(i => i.complete && i.naturalWidth === 0)
                    .map(i => i.currentSrc || i.src).slice(0, 8)""")
                print(f'{mode} {name}: saved; errors={errors[:3]}; broken={broken}')
            ctx.close()
        browser.close()


if __name__ == '__main__':
    main()
