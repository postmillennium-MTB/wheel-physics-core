#!/usr/bin/env python3
"""
A second, separate calculation of the wheel, to compare with the engine.

The other checks compare js/engine.js with Matthew Ford's bike-wheel-calc.
Both use his Mode Matrix method (Ford 2018, PhD thesis, Northwestern), so they
cannot show an error the two share. This script does not import his code or use
his method. It builds the same wheel as an ordinary 3D frame: the rim is a ring
of straight beam elements (textbook 12x12 Euler-Bernoulli frame element), each
spoke is a bar pinned at the hub and the rim, and the loads are solved directly.

The modelling assumptions are kept the same as the engine's, so the answers
should agree: hub held rigid, rim radius ERD/2 + 3.5 mm, spokes meeting the rim
at its centroid, 3-cross lacing, spoke steel 210 GPa, spoke tension stiffening,
and the rim's hoop compression softening it sideways only.

What it computes (stiffness and strength are different things):
  F_lat, F_rad  STRENGTH. Discrete spokes. Unit load at each of the first four
                spokes; load at which the first spoke reaches zero tension.
  K_lat, K_rad  STIFFNESS as the tools define it: each side's spokes spread
                evenly around the rim, side-to-side and up-down not coupled.
  T_c           average spoke tension at which the rim buckles, discrete spokes.
"""
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import eigsh, splu

G0 = 9.81
E_SPOKE = 210e9


def frame_element(L, EA, EI_lat, EI_rad, GJ):
    """Local axes: x along the rim, y in the wheel plane, z sideways.
    DOF per node: ux uy uz rx ry rz. EI_rad bends in x-y, EI_lat in x-z."""
    k = np.zeros((12, 12))
    k[np.ix_([0, 6], [0, 6])] += EA / L * np.array([[1, -1], [-1, 1]])
    k[np.ix_([3, 9], [3, 9])] += GJ / L * np.array([[1, -1], [-1, 1]])
    h = lambda EI, s: EI / L**3 * np.array([
        [12, s*6*L, -12, s*6*L], [s*6*L, 4*L*L, -s*6*L, 2*L*L],
        [-12, -s*6*L, 12, -s*6*L], [s*6*L, 2*L*L, -s*6*L, 4*L*L]])
    k[np.ix_([1, 5, 7, 11], [1, 5, 7, 11])] += h(EI_rad, 1)
    k[np.ix_([2, 4, 8, 10], [2, 4, 8, 10])] += h(EI_lat, -1)
    return k


def frame_geometric_lateral(L):
    """Consistent geometric stiffness for a unit axial force, sideways only."""
    k = np.zeros((12, 12))
    s = -1
    k[np.ix_([2, 4, 8, 10], [2, 4, 8, 10])] = 1 / (30 * L) * np.array([
        [36, s*3*L, -36, s*3*L], [s*3*L, 4*L*L, -s*3*L, -L*L],
        [-36, -s*3*L, 36, -s*3*L], [s*3*L, -L*L, -s*3*L, 4*L*L]])
    return k


class FrameWheel:
    def __init__(self, erd_mm, hub, d_ds, d_nds, t_ds_kgf, EIL, EIR, GJ, EA, ns, per_spoke=16):
        self.R = R = erd_mm / 2000 + 0.0035
        self.ns, self.n = ns, ns * per_spoke
        # ── spokes: NDS holes at even rim positions, DS at odd ones ──
        self.spokes = []
        half = ns // 2
        for i in range(ns):
            ds = i % 2 == 1
            j = i // 2                                   # index within its side
            th = 2 * np.pi * i / ns
            swing = (1 if j % 2 == 0 else -1) * 3 * 2 * np.pi / half   # 3-cross
            rh = (hub['pds'] if ds else hub['pnds']) / 2000
            z = -hub['ds'] / 1000 if ds else hub['nds'] / 1000
            rim = np.array([R * np.cos(th), R * np.sin(th), 0.0])
            eye = np.array([rh * np.cos(th + swing), rh * np.sin(th + swing), z])
            v = eye - rim
            L = np.linalg.norm(v)
            d = d_ds if ds else d_nds
            self.spokes.append(dict(node=i * per_spoke, ds=ds, u=v / L, L=L, th=th,
                                    EA=np.pi / 4 * (d / 1000)**2 * E_SPOKE))
        # ── tension: the hub's sideways force balance fixes NDS from DS ──
        s_ds, s_nds = self.spokes[1], self.spokes[0]
        T_ds = t_ds_kgf * G0
        T_nds = T_ds * abs(s_ds['u'][2]) / abs(s_nds['u'][2])
        for s in self.spokes:
            s['T'] = T_ds if s['ds'] else T_nds
            er = np.array([np.cos(s['th']), np.sin(s['th']), 0])
            s['radial'] = -s['u'] @ er                    # inward share of tension
        self.ratio = 100 * min(T_ds, T_nds) / max(T_ds, T_nds)
        self.T_avg = sum(s['T'] * s['radial'] for s in self.spokes) / ns
        # hoop compression from the spokes' inward pull
        self.C = ns * self.T_avg / (2 * np.pi)
        self._rim(EIL, EIR, GJ, EA)

    def _rim(self, EIL, EIR, GJ, EA):
        n, R = self.n, self.R
        th = 2 * np.pi * np.arange(n) / n
        P = np.c_[R * np.cos(th), R * np.sin(th), np.zeros(n)]
        L = np.linalg.norm(P[1] - P[0])
        ke, kg = frame_element(L, EA, EIL, EIR, GJ), frame_geometric_lateral(L)
        r, c, vm, vg = [], [], [], []
        for e in range(n):
            a, b = e, (e + 1) % n
            x = (P[b] - P[a]) / L
            z = np.array([0, 0, 1.0])
            Q = np.array([x, np.cross(z, x), z])
            T = np.kron(np.eye(4), Q)
            dof = np.r_[6 * a:6 * a + 6, 6 * b:6 * b + 6]
            rr, cc = np.meshgrid(dof, dof, indexing='ij')
            r.append(rr.ravel()); c.append(cc.ravel())
            vm.append((T.T @ ke @ T).ravel()); vg.append((T.T @ kg @ T).ravel())
        r, c = np.concatenate(r), np.concatenate(c)
        N = 6 * n
        self.Krim = coo_matrix((np.concatenate(vm), (r, c)), shape=(N, N)).tocsc()
        self.Kgeo = coo_matrix((np.concatenate(vg), (r, c)), shape=(N, N)).tocsc()  # per N of tension

    def _add(self, blocks):
        r, c, v = [], [], []
        for node, k in blocks:
            d = np.arange(6 * node, 6 * node + 3)
            rr, cc = np.meshgrid(d, d, indexing='ij')
            r.append(rr.ravel()); c.append(cc.ravel()); v.append(k.ravel())
        N = 6 * self.n
        return coo_matrix((np.concatenate(v), (np.concatenate(r), np.concatenate(c))), shape=(N, N)).tocsc()

    @staticmethod
    def _spoke_k(s, tension=True, material=True):
        nn = np.outer(s['u'], s['u'])
        return (s['EA'] / s['L'] * nn if material else 0) + (s['T'] / s['L'] * (np.eye(3) - nn) if tension else 0)

    def strength(self):
        K = self.Krim - self.C * self.Kgeo + self._add([(s['node'], self._spoke_k(s)) for s in self.spokes])
        lu = splu(K)
        out = {}
        for name, direction in (('F_lat', None), ('F_rad', 'r')):
            best = np.inf
            for j in range(4):
                s0 = self.spokes[j]
                d = np.array([0, 0, 1.0]) if direction is None else -np.array([np.cos(s0['th']), np.sin(s0['th']), 0])
                f = np.zeros(6 * self.n); f[6 * s0['node']:6 * s0['node'] + 3] = d
                x = lu.solve(f)
                for s in self.spokes:
                    dT = -s['EA'] / s['L'] * (s['u'] @ x[6 * s['node']:6 * s['node'] + 3])
                    if abs(dT) > 1e-12: best = min(best, s['T'] / abs(dT))
            out[name] = best / G0
        return out

    def stiffness(self, coupled=False):
        """Spokes spread evenly around the rim. In polar axes (radial, along-rim,
        sideways) the average of the four lacing positions is the same at every node."""
        k = np.zeros((3, 3))
        for s in self.spokes[:4]:
            e = np.array([[np.cos(s['th']), np.sin(s['th']), 0], [-np.sin(s['th']), np.cos(s['th']), 0], [0, 0, 1]])
            k += e @ self._spoke_k(s) @ e.T / 4
        if not coupled:
            k[0, 2] = k[2, 0] = k[1, 2] = k[2, 1] = 0
        k = k * self.ns / self.n
        blocks = []
        for i in range(self.n):
            t = 2 * np.pi * i / self.n
            e = np.array([[np.cos(t), np.sin(t), 0], [-np.sin(t), np.cos(t), 0], [0, 0, 1]])
            blocks.append((i, e.T @ k @ e))
        lu = splu(self.Krim - self.C * self.Kgeo + self._add(blocks))
        out = {}
        for name, dof in (('K_lat', 2), ('K_rad', 0)):
            f = np.zeros(6 * self.n); f[dof] = 1
            out[name] = 1 / lu.solve(f)[dof] / 1000
        return out

    def buckling(self):
        """Smallest average tension at which stiffness minus softening is singular."""
        Km = self.Krim + self._add([(s['node'], self._spoke_k(s, tension=False)) for s in self.spokes])
        Ks = self._add([(s['node'], self._spoke_k(s, material=False)) for s in self.spokes])
        Kg = (self.C * self.Kgeo - Ks) / self.T_avg
        # fixed start vector so repeat runs give the same digits
        v0 = np.random.default_rng(0).standard_normal(6 * self.n)
        mu = eigsh(Kg, k=1, M=Km, which='LA', v0=v0, return_eigenvectors=False)[0]
        return 1 / mu / G0
