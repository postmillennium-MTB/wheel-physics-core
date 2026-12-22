# usage: python3 -I ford_peaks.py <bike-wheel-calc path> <hub_catalogue.json> <out.json>
# The Lab prints the drive-side tension at which lateral strength peaks. This finds
# that peak with Ford's own library (bike-wheel-calc, MIT) for all 30 hubs at the
# default build (29", ERD 605, 32 spokes, 2.0 mm, TK540 rim), for peaks.mjs.
import json, sys, os
os.environ['OMP_NUM_THREADS'] = '1'
from multiprocessing import Pool
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ford_cases.py')).read()
bwc, casef, outf = sys.argv[1:4]
cat = json.load(open(casef)); R = cat['rim_constants']
ns = {}; sys.argv = ['x', bwc, os.devnull, os.devnull, '0', '1']
exec(src.split('cases = json.load')[0], ns)          # same wheel_for / first_slack as ford_cases.py
def F(h, T):
    c = dict(erd=605, hub=h, Ns=32, tDS=T, dDS=2, dNDS=2, EIL=R['EIL'], EIR=R['EIR'], GJ=R['GJ'], EA=R['EA_rim'])
    w = ns['wheel_for'](c); mm = ns['ModeMatrix'](w, N=24)
    return ns['first_slack'](w, mm, mm.K_rim(tension=True, r0=False) + mm.K_spk(tension=True, smeared_spokes=False), 0) / 9.81
def peak(h):
    # Stay below the rim's buckling tension: past it the matrix is not a stable
    # wheel and the first-slack load it returns means nothing.
    w = ns['wheel_for'](dict(erd=605, hub=h, Ns=32, tDS=100, dDS=2, dNDS=2, EIL=R['EIL'], EIR=R['EIR'], GJ=R['GJ'], EA=R['EA_rim']))
    T_avg = sum(s.tension * s.n[1] for s in w.spokes) / 32
    T_c = ns['calc_buckling_tension_modematrix'](w, smeared_spokes=False, coupling=True, r0=False, N=24)
    top = int(100 * T_c / T_avg)                                          # as drive-side kgf
    best = max(range(100, top, 15), key=lambda T: F(h, T))                # coarse scan, then every 1 kgf
    f = {T: F(h, T) for T in range(best - 14, min(best + 15, top))}
    T = max(f, key=f.get); return {'hub': h['name'], 'peak_tDS_kgf': T, 'F_lat_kgf': f[T]}
if __name__ == '__main__':
    with Pool(4) as p: json.dump(p.map(peak, cat['hubs']), open(outf, 'w'), indent=1)
