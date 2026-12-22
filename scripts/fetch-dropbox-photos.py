#!/usr/bin/env python3
"""Download photos listed in a saved Dropbox MCP download_link result file.

Usage: fetch-dropbox-photos.py <tool-result.json> <destination-dir>
Single-use URLs are consumed on first GET; run right after link generation.
"""
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor


def find_entries(obj):
    if isinstance(obj, dict):
        if 'entries' in obj and isinstance(obj['entries'], list):
            return obj['entries']
        for value in obj.values():
            found = find_entries(value)
            if found:
                return found
    elif isinstance(obj, list):
        for value in obj:
            found = find_entries(value)
            if found:
                return found
    elif isinstance(obj, str) and obj.strip().startswith('{'):
        try:
            return find_entries(json.loads(obj))
        except json.JSONDecodeError:
            return None
    return None


def main():
    result_file, dest = sys.argv[1], sys.argv[2]
    os.makedirs(dest, exist_ok=True)
    entries = find_entries(json.load(open(result_file)))
    if not entries:
        sys.exit('No entries found in ' + result_file)

    def fetch(entry):
        target = os.path.join(dest, entry['name'])
        if os.path.exists(target) and os.path.getsize(target) == entry['size']:
            return f'skip {entry["name"]}'
        proc = subprocess.run(
            ['curl', '-sS', '-f', '--retry', '2', '-o', target, entry['download_url']],
            capture_output=True, text=True)
        if proc.returncode != 0:
            return f'FAIL {entry["name"]}: {proc.stderr.strip()}'
        actual = os.path.getsize(target)
        return ('ok   ' if actual == entry['size'] else 'SIZE?') + f' {entry["name"]} ({actual})'

    with ThreadPoolExecutor(max_workers=6) as pool:
        for line in pool.map(fetch, entries):
            print(line)


if __name__ == '__main__':
    main()
