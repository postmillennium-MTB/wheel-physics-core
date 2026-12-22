#!/usr/bin/env python3
"""usage: python3 tc_side_check.py <cases.json> <out.json>
Why T_c alone did not close to the frame model at 96 modes.

bike-wheel-calc (Matthew Ford, MIT) documents K_spk_geom as the part "such that
K_spk = K_spk_matl + T_avg*K_spk_geom". This tests that identity in his library
on dished wheels, first as written (each spoke weighted by its own |n_u|) and
then with the opposite side's |n_u|, which is how the library's own
apply_tension() sets the tensions. It then recomputes the buckling tension both
ways. Nothing in the library or the engine is changed."""
import json, os, sys
os.environ.setdefault('OMP_NUM_THREADS', '1')
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from scipy.linalg import eigh
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'third-party/dashdotrobot/bike-wheel-calc'))
from bikewheelcalc import BicycleWheel, Rim, Hub
from bikewheelcalc.mode_matrix import ModeMatrix


def one(c):
    E, G, h = 69e9, 26e9, c['hub']
    w = BicycleWheel()
    w.rim = Rim.general(radius=c['erd'] / 2000 + 0.0035, area=c['EA'] / E, I_rad=c['EIR'] / E, I_lat=c['EIL'] / E,
                        J_tor=c['GJ'] / G, I_warp=0., young_mod=E, shear_mod=G)
    w.hub = Hub(diameter_nds=h['pnds'] / 1000, diameter_ds=h['pds'] / 1000, width_nds=h['nds'] / 1000, width_ds=h['ds'] / 1000)
    w.lace_cross_ds(c['Ns'] // 2, 3, c['dDS'] / 1000, 210e9)
    w.lace_cross_nds(c['Ns'] // 2, 3, c['dNDS'] / 1000, 210e9)
    w.apply_tension(T_right=c['tDS'] * 9.81)
    mm = ModeMatrix(w, N=24)
    T_avg = np.mean([s.tension * s.n[1] for s in w.spokes])
    dK = mm.K_spk(tension=True, smeared_spokes=False) - mm.K_spk(tension=False, smeared_spokes=False)
    as_written = mm.K_spk_geom(smeared_spokes=False)
    a, b = w.spokes[0], w.spokes[1]
    T_d = abs(a.n[0] * b.n[1]) + abs(b.n[0] * a.n[1])
    other = np.zeros_like(as_written)
    for i, s in enumerate(w.spokes):
        B = mm.B_theta(s.rim_pt[1]); o = b if i % 2 == 0 else a
        other += 2 * abs(o.n[0]) / T_d * B.T @ s.calc_k_geom() @ B
    err = lambda Kg: float(np.abs(T_avg * Kg - dK).max() / np.abs(dK).max() * 100)
    Km = mm.K_rim_matl(r0=False) + mm.K_spk(tension=False, smeared_spokes=False)
    tc = lambda Kg: 1 / eigh(mm.K_rim_geom(r0=False) - Kg, Km, eigvals_only=True)[-1] / 9.81
    t0, t1 = tc(as_written), tc(other)
    return dict(identity_err_pct_as_written=err(as_written), identity_err_pct_other_side=err(other),
                T_c_as_written=float(t0), T_c_other_side=float(t1), T_c_change_pct=float((t1 / t0 - 1) * 100))


if __name__ == '__main__':
    cases = [c for c in json.load(open(sys.argv[1])) if c['tag'] != '29in']
    with Pool(4) as p:
        r = p.map(one, cases, chunksize=5)
    col = lambda k: [x[k] for x in r]
    out = {'builds': len(r),
           'identity_err_pct_as_written': [min(col('identity_err_pct_as_written')), max(col('identity_err_pct_as_written'))],
           'identity_err_pct_other_side': [min(col('identity_err_pct_other_side')), max(col('identity_err_pct_other_side'))],
           'T_c_change_pct': [min(col('T_c_change_pct')), max(col('T_c_change_pct'))]}
    json.dump(out, open(sys.argv[2], 'w'), indent=1); print(json.dumps(out, indent=1))
