"""Exact value from the integer table resultats/k9_D16_17.json (Python standard library only, instant).
Each table row is [colour, rank, i, j, count]; value = 2^35 * sum count * 2^-rank * (1-r)^i * r^j / 2^(9*mh + 8*s)."""
import json, sys
from fractions import Fraction as F
d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'resultats/k9_D16_17.json'))
def value(r):
    t = sum(F(n, 2**k) * (1-r)**i * r**j for c, k, i, j, n in d['tab'])
    return t * 2**35 / 2**(d['mh']*d['T'] + d['s']*(d['T']-1))
old, new = value(F(1)), value(F(67, 68))
assert old == F(5200173894829, 2**43), 'r=1 must give the published value of [Bus2026b-89g]'
assert new == F(92947829020166882781885476354149691031789069841351, 157227337100317883241247027910584566159585503608832)
assert new < F(591168372717, 10**12) < old
print('r = 1     :', old, float(old)); print('r = 67/68 :', new, float(new)); print('all checks passed')
