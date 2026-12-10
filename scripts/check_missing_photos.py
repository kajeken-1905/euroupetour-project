"""Fail if any city or sight image path in the generated data has no file under public/.
Run after `npm run gen`, before building: python3 scripts/check_missing_photos.py"""
import glob, json, os, sys

missing = []
for f in sorted(glob.glob('src/data/by-country/*.json')):
    for c in json.load(open(f))['cities']:
        for x in [c.get('image'), c.get('signatureImage')] + [h.get('image') for h in c['highlights']]:
            if x and not os.path.exists('public' + x):
                missing.append(f'{os.path.basename(f)[:-5]} {c["id"]} {x}')
print(f'{len(missing)} missing photo files')
print('\n'.join(missing))
sys.exit(1 if missing else 0)
