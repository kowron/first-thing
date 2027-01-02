"""czy żyły leżą po właściwej stronie tętnic (Bochenek 515–517, 522–525, 530–535) i czy przedłużenia się stykają – z dane3d_zyly.json i dane3d.json"""
from mk_nar_z import *
V = {}
for c in json.load(open(T3+'/dane3d_zyly.json'))['e']: V[c['i'], c['s'], c.get('cz', 0)] = (np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'])/50)
def rel(v, t, zz, st='L', tz=0, vz=0):
    A, _ = V[v, st, vz]; B, _ = tet(t, tz, st); W = []
    for z in zz:
        a = A[abs(A[:, 2]-z).argmin()]; b = B[np.linalg.norm(B-a, axis=1).argmin()]; d = a-b; s = 1 if st != 'P' else -1; W.append(f"z{z}: {'przyśr' if d[0]*s < 0 else 'bocznie'} {abs(d[0]):.0f}, {'tył' if d[1] > 0 else 'przód'} {abs(d[1]):.0f}, {'wyżej' if d[2] > 0 else 'niżej'} {abs(d[2]):.0f}")
    print(v, st, '|', ' ; '.join(W))
rel('z-udowa', 't-udowa', (820, 780, 700, 600, 530, 485)); rel('z-podkolanowa', 't-podkolanowa', (475, 440, 400, 360, 330, 316)); rel('z-biodrowa-zewnetrzna', 't-biodrowa-zewnetrzna', (885, 870, 850, 835)); rel('z-biodrowa-wewnetrzna', 't-biodrowa-wewnetrzna', (888, 875, 862, 850))
rel('z-biodrowa-wspolna', 't-biodrowa-wspolna', (930, 918, 905, 896)); rel('z-biodrowa-wspolna-prawa', 't-biodrowa-wspolna', (930, 918, 905, 896), 'P'); rel('z-gleboka-uda', 't-gleboka-uda', (740, 700, 650, 560))
def styk(a, b, st='L'): A, B = V[a, st, 0], V[b, st, 0]; print('styk', a, b, round(float(np.linalg.norm(A[0][-1]-B[0][0])), 2), 'r', A[1][-1], B[1][0])
for a, b in (('z-biodrowa-zewnetrzna', 'z-udowa'), ('z-udowa', 'z-podkolanowa'), ('z-odpiszczelowa', 'z-brzezna-przysrodkowa'), ('z-odstrzalkowa', 'z-brzezna-boczna'), ('z-piszczelowe-przednie', 'z-grzbietowe-stopy'), ('z-podeszwowe-boczne', 'z-luk-podeszwowy')): styk(a, b); styk(a, b, 'P')
B = V['z-biodrowa-wspolna', 'L', 0][0]; Q = V['z-biodrowa-wspolna-prawa', 'P', 0][0]; g = V['z-glowna-dolna', 'S', 0][0][-1]; print('główna dolna', g, 'do lewej', np.linalg.norm(B[0]-g).round(2), 'do prawej', np.linalg.norm(Q[0]-g).round(2)); a, b = jedn(B[-1]-B[0]), jedn(Q[-1]-Q[0]); print('kąt zlania', round(float(np.degrees(np.arccos(a@b)))), 'dł. L/P', round(luk(B)[-1]), round(luk(Q)[-1]))
O, r = V['z-odpiszczelowa', 'L', 0]; U = V['z-udowa', 'L', 0][0]; e = U[np.linalg.norm(U-O[0], axis=1).argmin()]; print('ujście odpiszczelowej z', O[0][2], '→', round(829-O[0][2]), 'mm poniżej więzadła; r', r[0], r[-1]); s = V['z-odstrzalkowa', 'L', 0]; print('odstrzałkowa ujście', s[0][0], 'r', s[1][0], s[1][-1])
v, _ = siatka('Left tibia'); m = v[(v[:, 2] < 6)]; k = m[m[:, 2].argmin()]; print('kostka przyśr.', k, m.min(0), 'odpiszczelowa koniec', O[-1].round(1)); w, _ = siatka('Left sartorius')
for z in (450, 500, 550, 600, 640): q = w[abs(w[:, 2]-z) < 5]; p = O[abs(O[:, 2]-z).argmin()]; i = q[q[:, 0].argmin()]; print(z, 'krawiecki brzeg przyśr.', i.round(), 'odpiszczelowa', p.round())
v, _ = siatka('Left fibula'); m = v[v[:, 2] < 0]; print('kostka boczna x', m[:, 0].min().round(), m[:, 0].max().round(), 'y', m[:, 1].min().round(), m[:, 1].max().round(), 'odstrz. przy z=-5', s[0][abs(s[0][:, 2]+5).argmin()].round())
