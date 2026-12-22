#!/usr/bin/env python3
"""usage: python3 compare_frame.py <engine_cases_*.json prefix> <out.csv> <summary.json>
Runs frame_wheel.py on every build and compares it with js/engine.js.
Pass rule: every output within 1% at the tools' 24 modes. (The two methods
describe the rim differently, so rounding-level agreement is not expected;
the 96-mode column shows whether the gap closes as it should.)"""
import csv, json, os, sys
os.environ.setdefault('OMP_NUM_THREADS', '1')
from multiprocessing import Pool
from frame_wheel import FrameWheel

KEYS = ['ratio', 'F_lat', 'F_rad', 'K_lat', 'K_rad', 'T_c']


def run(c):
    a = (c['erd'], c['hub'], c['dDS'], c['dNDS'], c['tDS'], c['EIL'], c['EIR'], c['GJ'], c['EA'], c['Ns'])
    w = FrameWheel(*a, per_spoke=16)
    f = {'ratio': w.ratio, **w.strength(), **w.stiffness(), 'T_c': w.buckling()}
    f.update({k + '_coupled': v for k, v in w.stiffness(coupled=True).items()})
    return f


if __name__ == '__main__':
    cases = sorted((c for k in range(4) for c in json.load(open(f'{sys.argv[1]}{k}.json'))), key=lambda c: c['i'])
    with Pool(4) as p:
        frames = p.map(run, cases, chunksize=5)
    rows, worst = [], {n: {k: 0 for k in KEYS} for n in ('n24', 'n96')}
    mean = {n: {k: 0 for k in KEYS} for n in ('n24', 'n96')}
    npass = 0
    for c, f in zip(cases, frames):
        r = {'tag': c['tag'], 'hub': c['hub']['name'], 'erd': c['erd'], 'Ns': c['Ns'], 'tDS': c['tDS'],
             'dDS': c['dDS'], 'dNDS': c['dNDS'], 'rim_scale': c['rim_scale']}
        ok = True
        for k in KEYS:
            r['frame_' + k], r['engine_' + k] = f'{f[k]:.6g}', f'{c["n24"][k]:.6g}'
            for n in ('n24', 'n96'):
                d = abs(c[n][k] / f[k] - 1) * 100
                r[f'{k}_diff_pct_{n}'] = f'{d:.3g}'
                worst[n][k] = max(worst[n][k], d); mean[n][k] += d / len(cases)
            ok &= abs(c['n24'][k] / f[k] - 1) < 0.01
        r['frame_K_lat_coupled'], r['frame_K_rad_coupled'] = f'{f["K_lat_coupled"]:.6g}', f'{f["K_rad_coupled"]:.6g}'
        r['pass'] = bool(ok); npass += int(ok); rows.append(r)
    with open(sys.argv[2], 'w', newline='') as fh:
        w = csv.DictWriter(fh, rows[0].keys(), lineterminator='\n'); w.writeheader(); w.writerows(rows)
    rnd = lambda t: {n: {k: float(f'{v:.2g}') for k, v in d.items()} for n, d in t.items()}
    cpl = {k: [min(x), max(x)] for k in ('K_lat', 'K_rad')
           for x in [[(f[k + '_coupled'] / f[k] - 1) * 100 for f in frames]]}
    s = {'builds': len(cases), 'pass': npass, 'worst_diff_pct': rnd(worst), 'mean_diff_pct': rnd(mean),
         'coupling_effect_pct_min_max': {k: [round(float(a), 2) for a in v] for k, v in cpl.items()}}
    json.dump(s, open(sys.argv[3], 'w'), indent=1)
    print(json.dumps(s, indent=1))
