"""Google Maps check, Ireland (2027-01-02): 143 sights + 213 shops. Run from the repo root with PYTHONPATH=scripts; safe to re-run."""
import re
from fix_maps_it_b1_2026_12 import url

# sights that opened a list, nothing, or the whole town -> one place
S = {
    'dublin-h14': ("St Stephen's Green Dublin", '0x48670e992e3291a3:0x5cd11f005ad837c'),
    'dublin-h19': ('Glendalough Visitor Centre', '0x486797cc6a969d6f:0xe90d9201241c0580'),
    'dublin-h5': ('Dublin Tourist Information Centre Barnardo Square', '0x48670e9b652f3f09:0xedf3a4371fc7c913'),
    'drogheda-h2': ("St. Peter's Church Drogheda", '0x48673a20b4c9f3ad:0xb0847d82b742d318'),
    'wicklow-h3': ('Powerscourt House & Gardens', '0x4867a6fd021be2a7:0x3dbbbe4c7f7d85bc'),
    'galway-h3': ('Salthill Promenade Galway', '0x485b97c43e38aa39:0x7367717c8fa8fca3'),
    'cork-h4': ('University College Cork', '0x4844902380bbc323:0x4d8a4bf0835e5291'),
    'cobh-h4': ('Spike Island Cobh', '0x484483c7c68c9aad:0x7478aff0f3c1fd05'),
    'kinsale-h2': ('Scilly Kinsale', '0x484461fbd5151f6b:0x8a8e4b0268b32457'),
    'kinsale-h3': ('Kinsale', '0x484461fb98d2012b:0xa00c7a99731ef70'),
    'cashel-h3': ('Cahir Castle', '0x4843358a982620cb:0xb50e4529f57483f3'),
    'killarney-h2': ('Muckross House', '0x48453dd37e645743:0x97b53fbc1b13e3a7'),
    'killarney-h4': ('Ring of Kerry', '0x48453fdeafeb5eb5:0x7fd351ec8f5344f5'),
    'limerick-h5': ('Shannon Bridge Limerick', '0x485b5c61856ee061:0x5b7276fdd51e3127'),
    'dingle-h2': ('Dingle Harbour', '0x484ffbb1df0dbd3d:0xa39728e1559992dd'),
    'dingle-h5': ('Gallarus Oratory', '0x484ffd88e0c35357:0x320486b416b32d77'),
    'dingle-h6': ('Conor Pass', '0x4845531388b9f5c7:0xd09bdb6186e5727'),
    'wexford-h2': ('Hook Lighthouse', '0x484295072a8a6727:0x715696050afddc3'),
    'wexford-h3': ('Johnstown Castle Estate Museum & Gardens', '0x48681d5d0eec7849:0x673d87640d2575ea'),
    'athlone-h1': ('Athlone Castle Visitor Centre', '0x485c49c2269db919:0x1bae17cb44b24bf6'),
    'athlone-h3': ('Clonmacnoise', '0x485c456142aad50f:0x2600c7a819badc41'),
    'sligo-h2': ("Drumcliffe Church & W. B Yeats' Grave", '0x485ee87e48ebe257:0x37ba09636e5b114d'),
    'killybegs-h1': ('Sliabh Liag Viewing Platform', '0x485f23187ac15503:0xf5943d304194b670'),
}
# shops, each matched to the address in the app
PL = {
    'dublin-fine_dining-4': ('The Dining Room at Fallon & Byrne', '0x48670e9cfa7cfead:0x8d0abd8874c861cf'),
    'dublin-korean-2': ('Kimchi Hophouse Dublin', '0x48670e86e5dd71eb:0x96cbdf0f45f3d4f6'),
    'kilkenny-bakery-1': ('Arán Bistro Kilkenny', '0x485d3b75534be73f:0x1d20ff256c66d5a7'),
    'kilkenny-cafe-1': ('The Pantry Kilkenny', '0x485d3a75f5272981:0x1c0b960e96925be8'),
    'dingle-fine_dining-4': ('The Half Door Restaurant Dingle', '0x484ffbc5c08f0bbd:0x495cb4807f5ffa0e'),
    'dingle-fine_dining-5': ('The Fish Box Dingle', '0x484ffb68295e5181:0x442f1a31d58cfff5'),
    'athlone-fine_dining-4': ('Il Colosseo Athlone', '0x485c49013fcbf87f:0x7a00943e5461335a'),
    'sligo-bakery-2': ("O'Hehirs Bakery & Cafe Sligo", '0x485ee834888ac8bd:0xea6e5bada70e0ae8'),
    'letterkenny-fine_dining-1': ('The Lemon Tree Restaurant Letterkenny', '0x485f94cd0a4af78d:0x5799d8fbe2e5d695'),
    'letterkenny-fine_dining-2': ('AYO Letterkenny', '0x485febe9a81eeb3d:0xe2f1b9b59b8c003e'),
    'inishowen-fine_dining-1': ('Diamond Cafe Carndonagh', '0x48600151dbd82b05:0x1d191b41486addbd'),
    'inishowen-fine_dining-3': ('The Butterbean Restaurant Carndonagh', '0x486001b6f4566e07:0x795fcc6d0e481639'),
    'inishowen-cafe-2': ("Nancy's Barn Ballyliffin", '0x48f55570f208f801:0x43d779908e5eac3c'),
}
# Irish Examiner reported the closure; Google '폐업함'
GONE = ['cobh-fine_dining-5']

if __name__ == '__main__':
    u = lambda q: url(*q)
    F = 'src/data/cities.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in S.items():
        t, c = re.subn(r'(id: "%s",\n(?:(?!\n      \},).)*?mapsUrl: ")([^"]*)"' % re.escape(k), lambda m: m[1] + u(q) + '"', t, count=1, flags=re.S)
        assert c == 1, k
    open(F, 'w', encoding='utf-8').write(t)
    F = 'src/data/places-ie-extra.ts'
    t = open(F, encoding='utf-8').read()
    for k, q in PL.items():
        line = re.search(r"  place\('%s',[^\n]*\n" % re.escape(k), t)[0].rstrip('\n')
        if 'mapsUrl:' in line:
            new = re.sub(r"mapsUrl: '[^']*'", lambda m: "mapsUrl: '%s'" % u(q), line)
        elif line.rstrip(',').endswith('})'):
            new = line.rstrip(',')[:-2].rstrip() + ", mapsUrl: '%s' })" % u(q) + ','
        else:
            new = line.rstrip(',')[:-1] + ", { mapsUrl: '%s' })" % u(q) + ','
        t = t.replace(line, new)
    for k in GONE:
        t = re.sub(r"  place\('%s',[^\n]*\n" % re.escape(k), '', t)
    open(F, 'w', encoding='utf-8').write(t)
    print(len(S), 'sights,', len(PL), 'shop links,', len(GONE), 'removed')
