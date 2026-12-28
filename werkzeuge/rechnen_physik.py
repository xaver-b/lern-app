"""Rechnet die Zahlenwerte der Physik-Inhalte nach (python3 werkzeuge/rechnen_physik.py). Die Werte stehen hier unabhängig vom Inhalt noch einmal als Ansatz.
Verwendet Literaturwerte; r(name, gerechnet, im Text, rel. Toleranz)."""
from math import *
h, c, e, me, mp, u, eps, mu, g = 6.62607e-34, 2.99792e8, 1.602177e-19, 9.10938e-31, 1.672622e-27, 1.660539e-27, 8.854188e-12, 4e-7*pi, 9.81
MeV = 931.494
n = f = 0
def r(name, ist, soll, tol=.02):
    global n, f; n += 1
    if abs(ist-soll) > tol*abs(soll) + 1e-300: f += 1; print(f'FALSCH {name}: gerechnet {ist:.5g}, im Text {soll:.5g}')
k = 1/(4*pi*eps)
# efeld
r('E Probeladung', 6e-6/2e-9, 3e3); r('Kraft -5nC', 5e-9*3e3, 15e-6); r('a Elektron', e*3e3/me, 5.3e14)
r('E Platten', 400/.02, 2e4); r('phi', 2e4*.005, 100); r('W', 3e-9*400, 1.2e-6); r('Beispiel Mitte', k*2e-9/.01, 1.8e3); r('Beispiel Summe', 2*k*2e-9/.01, 3.6e3)
r('Nullpunkt a', 4/.2**2, 1/.1**2); r('Nullpunkt b', 4/.6**2, 1/.3**2)
for a, b, s in ((5,810,4050),(10,395,3950),(20,202,4040),(40,99,3960)): r('phi r', a*b, s, .001)
r('Filter E', 6e4/.2, 3e5); r('Filter F', 3e5*1e-15, 3e-10); r('Filter FG', 4e-12*g, 3.9e-11); r('Filter a', 3e-10/4e-12, 75); r('Filter t', sqrt(.2/75), .052)
# Regression Wassertrog
xs, ys = [0,2,4,6,8,10], [0,2.4,4.9,7.1,9.6,12]; mx, my = sum(xs)/6, sum(ys)/6; r('Trog', sum((a-mx)*(b-my) for a,b in zip(xs,ys))/sum((a-mx)**2 for a in xs), 1.2)
# kondensator
r('Q', 470e-6*12, 5.6e-3); r('E', .5*470e-6*144, 3.4e-2); r('C', eps*.04/1e-3, .35e-9, .02); r('C diel', 5*eps*.04/1e-3, 1.8e-9, .02); r('A', 1e-3/eps, 1.1e8, .03)
r('tau', 47e-6*1e5, 4.7); r('I10', .1*exp(-10/4.7), .012, .02); r('T', 4.7*log(2), 3.3, .02)
for a, b, s in ((2,.94,.47),(4,1.9,.475),(6,2.8,.467),(8,3.77,.471)): r('Q/U', b/a, s, .002)
r('Defi U', sqrt(400/32e-6), 3.5e3); r('Defi Q', 32e-6*sqrt(400/32e-6), .11, .03); r('Defi I', sqrt(400/32e-6)/50, 71); r('Defi tau', 32e-6*50, 1.6e-3); r('Defi %', 1-exp(-2), .865, .001)
I, t = [100,61,37,22,14,5], [0,5,10,15,20,30]; q = sum((I[i]+I[i+1])/2*(t[i+1]-t[i]) for i in range(5)); r('Trapez', q, 980, .002); r('C Messung', q/12, 82, .01); r('I0', 12/120e3, 1e-4)
r('Fehlerzeile', .5*1e-4*400, 2e-2)
# teilchen
r('v 500V', sqrt(2*e*500/me), 1.33e7, .005); r('v/c', sqrt(2*e*500/me)/c, .044); r('500eV', 500*e, 8.01e-17); r('sqrt', sqrt(mp/me), 43, .01); r('B', .012/(5*.04), .06); r('B Spule', mu*600/.5*2, 3e-3); r('r', me*1.33e7/e/1.2e-3, .063)
v = 6e4/.3; r('Filter', v, 2e5); r('r20', 20*u*v/e/.5, .083); r('r22', 22*u*v/e/.5, .091); r('Abstand', 4*u*v/e/.5, .017, .03)
r('klassisch', sqrt(2/.511), 2, .02); G = 1.511/.511; r('gamma', G, 2.96, .002); r('v rel', sqrt(1-1/G**2), .94, .003); r('p', sqrt(1.511**2-.511**2), 1.42, .003); r('Hall', .5*.2*5e-3, .5e-3); r('256kV', me*c*c/2/e, 256e3, .003)
for b, s in ((.1,1.005),(.5,1.15),(.9,2.29),(.99,7.09)): r('gamma-Tabelle', 1/sqrt(1-b*b), s, .005)
# induktion
r('dPhi', .08*2e-3, 1.6e-4); r('U', 500*1.6e-4/.4, .2); L = mu*1e6*1e-3/.5; r('L', L, 2.5e-3); r('E', .5*L*16, 2e-2); r('Scheitel', 100*.15*.01*2*pi*50, 47); r('Emag', .5*.8*.36, .14, .04); r('Uaus', .8*.6/1e-3, 480); r('Schleife', .5*.08*.05, 2e-3); r('F', .5*.02*.08, 8e-4); r('P', 8e-4*.05, 4e-5); r('P el', 2e-3*.02, 4e-5)
# schwingkreis
T = lambda L, C: 2*pi*sqrt(L*C)
r('T1', T(.5,20e-6), 2e-2); r('T2', T(.04,10e-6), 4e-3, .01); r('omega', 1/sqrt(4e-7), 1.6e3, .02); r('Im', sqrt(4e-3/.04), .32); r('I bei 10V', sqrt(3e-3/.04), .27, .02); r('omega ms', 1/sqrt(4e-7)/1000, 1.5811, 1e-4)
for C, t_, s in ((1,1.2,1.44),(2,1.7,1.45),(4,2.4,1.44),(8,3.4,1.45)): r('T²/C', t_**2/C, s, .005)
r('L', 1.44/4/pi**2, .037, .02); r('Funk', 1/(4*pi**2*13.56e6**2*2e-6), 69e-12)
# wellen
r('WLAN', c/2.4e9, .13, .05); r('grün', c/550e-9, 5.45e14, .002); r('Gitter', 2e-6*sin(radians(15.4)), 531e-9, .002); r('2. Ord.', degrees(asin(2*531/2000)), 32.1, .002); r('b/l', 2000/531, 3.8, .01); r('Laser', .25e-3*6.3e-3/2.5, 630e-9, .001); r('Mikro', c/3.1e-2, 9.7e9, .005)
lam = lambda d: 1e6/300*sin(atan(d/50)); r('LED', lam(8), 527, .001); r('LED 8,1', lam(8.1), 533, .001); r('Winkel', degrees(atan(.16)), 9.09, .001)
r('Grenz 50kV', h*c/e/5e4, 25e-12); r('70kV', h*c/e/7e4*1e12, 17.7, .002); r('50kV', h*c/e/5e4*1e12, 24.8, .002); r('Photon 2GHz', h*2e9/e, 8.3e-6, .005)
r('NWA1', .5*8+.2*6+.3*7, 7.3, 1e-9); r('NWA2', .8+2.7, 3.5, 1e-9); r('NWA3', 3+2+.9, 5.9, 1e-9); r('10GHz', c/1e10, .03, .01)
# quanten
p = lambda U: sqrt(2*me*e*U)
r('p 4kV', p(4e3), 3.4e-23); r('lam 4kV', h/p(4e3), 19e-12, .03); r('Ball', h/8.6, 7.7e-35); E5 = h*c/500e-9; r('E500', E5, 4e-19); r('eV', E5/e, 2.5, .01); r('p500', h/500e-9, 1.3e-27, .03); r('n', 1e-3/E5, 2.5e15, .02)
w = [a*b/10 for a,b in ((2.4,27.4),(3,22.3),(3.4,19.3),(3.8,17.6))]; [r('lam p', a, b, .002) for a,b in zip(w,(6.58,6.69,6.56,6.69))]; r('Mittel', sum(w)/4, 6.63, .001)
hs = []
for U, l, fr, E in ((20,62,4.84,3.2),(30,41.5,7.23,4.81),(40,31,9.68,6.41),(50,24.8,12.1,8.01)): r('f', c/l/1e-12, fr*1e18, .003); r('E', e*U*1e3, E*1e-15, .003); hs.append(e*U*1e3/(c/l/1e-12)*1e34)
for a, b in zip(hs,(6.62,6.65,6.62,6.62)): r('h', a, b, .002)
r('h Mittel', sum(hs)/4, 6.63, .002); r('Elektron', h/me/7e6, 1e-10, .05); r('Streifen', h/me/7e6*1/1e-6, 1e-4, .05)
# atom
Et = lambda L, m=me: h*h/8/m/L**2
r('E1 Topf', Et(.5e-9)/e, 1.5, .01); r('E1 J', Et(.5e-9), 2.4e-19, .02); r('Photon 21', h*c/(3*Et(.5e-9)), 2.7e-7, .02)
B = lambda m, n_: 1239.84/(13.6*(1/n_**2-1/m**2))
for m, s in ((3,656),(4,486),(5,434)): r('Balmer', B(m,2), s, .003)
for m, s in ((3,1.89),(4,2.55),(5,2.86)): r('dE', 13.6*(.25-1/m**2), s, .003)
r('Lyman', B(2,1), 122, .005); r('Mo', 1240/17400, .0713, .002); r('Hg', 1240/4.9, 253, .002); r('Farb E1', Et(1e-9)/e, .38, .02); r('Farb dE', 7*Et(1e-9)/e, 2.6, .02); r('Farb lam', h*c/7/Et(1e-9), 470e-9, .01)
r('410', B(6,2), 410, .003)
# struktur
r('20GeV', 1240/2e10, 6.2e-8); r('10keV', 1240/1e4, .12, .04); r('LHC', 6.8e12*e, 1.1e-6, .02); r('LHC/m', 6.8e12/938e6, 7.2e3, .01)
# kern
H, N = 1.007825, 1.008665; d = lambda Z, A, m: Z*H+(A-Z)*N-m
r('He d', d(2,4,4.002602), .030378, 1e-5); r('He E', d(2,4,4.002602)*MeV, 28.3, .002); r('He/A', d(2,4,4.002602)*MeV/4, 7.07, .001)
Q = 209.982874-205.974465-4.002602; r('Po d', Q, .005807, 1e-4); r('Po Q', Q*MeV, 5.41, .002); r('Po a', Q*MeV*206/210, 5.31, .002)
r('Fe d', d(26,56,55.934936), .528464, 1e-5); r('Fe E', d(26,56,55.934936)*MeV, 492.3, .0005); r('Fe/A', d(26,56,55.934936)*MeV/56, 8.79, .001); r('U d', d(92,235,235.04393), 1.915065, 1e-5); r('U E', d(92,235,235.04393)*MeV, 1784, .001); r('U/A', d(92,235,235.04393)*MeV/235, 7.59, .001)
s = 235.04393-140.914411-91.926156-2*N; r('Sp d', s, .186033, 1e-5); r('Sp Q', s*MeV, 173, .003); fu = 2.014102+3.016049-4.002602-N; r('Fu d', fu, .018884, 1e-4); r('Fu Q', fu*MeV, 17.6, .003); r('Sp/A', 173/236, .73, .006); r('Fu/A', 17.6/5, 3.5, .01)
r('Kern E1', Et(1e-14,1.67e-27), 3.3e-13, .01); r('Kern MeV', Et(1e-14,1.67e-27)/e/1e6, 2.1, .03); r('C14', (14.003242-14.003074)*MeV*1000, 156, .01)
# radioaktiv
r('Iod', 400*2**(-10/8), 168, .002); r('Iod t', 8*log(100)/log(2), 53, .005); r('Dosis', 4e-3/80, 5e-5); la = log(820/102)/240; r('lam', la, 8.7e-3, .005); r('T', log(2)/la, 80, .01)
for a, b, s in ((485,820,.59),(290,485,.6),(170,290,.59),(102,170,.6)): r('Quot', a/b, s, .01)
ag = lambda x: -5730*log(x)/log(2); r('C14 60', ag(.6), 4.2e3, .01); r('62', ag(.62), 3.95e3, .002); r('58', ag(.58), 4.5e3, .002)
r('Cs', 2**(-4/3), .4, .01); lc = log(2)/30/3.16e7; r('Cs l', lc, 7.3e-10, .005); r('Cs N', 1200/lc, 1.6e12, .03); r('Cs m', 1200/lc*137*u, 3.7e-13, .01); r('Cs H', 240*1.3e-8, 3.1e-6, .01); r('Cs %', 3.12e-6/2.1e-3*100, .15, .02)
r('Sp/s', 3e9/3.2e-11, 9.4e19, .005); r('Sp/d', 9.375e19*86400, 8.1e24, .002); r('kg', 8.1e24*235*u, 3.2, .02)
# Abitur
v = sqrt(2*e*250/me); r('p1a', v, 9.38e6, .001); r('p1a %', v/c, .031, .02); Bf = me*v/e/.05; r('p1b', Bf, 1.07e-3, .005); r('p1c', v*Bf, 1e4, .01); r('p1c U', v*Bf*.04, 4e2, .01)
r('p2a', T(25e-3,4e-6), 2e-3, .01); r('p2a I', 12*sqrt(4e-6/25e-3), .15, .02); r('p2d', 2500*sin(atan(7.9/30)), 637, .001); r('p2d n', 2500*7.9/30, 658, .001); r('WLAN eV', h*2.4e9/e, 1e-5, .02)
r('p3a', p(3e3), 2.96e-23, .002); r('p3a l', h/p(3e3), 22e-12, .03); r('p3c', Et(.4e-9)/e, 2.4, .03); r('p3c J', Et(.4e-9), 3.8e-19, .01); r('p3c2', 4*Et(.4e-9)/e, 9.4, .005); r('p3c d', 3*Et(.4e-9)/e, 7.1, .01); r('p3c l', h*c/3/Et(.4e-9), 1.8e-7, .03); r('p3d', B(3,1), 103, .005)
r('p4b', 59.933816-59.930785, .003031, 1e-3); r('p4b Q', .003031*MeV, 2.82, .002); lc = log(2)/5.27/3.16e7; r('p4c', lc, 4.16e-9, .002); r('p4c N', 2e14/lc, 4.8e22, .005); r('p4c m', 2e14/lc*60*u, 4.8e-3, .005); r('p4c t', 5.27*log(200/120)/log(2), 3.9, .01); r('p4d %', 2.5e-6/2.1e-3*100, .12, .01)
print(f'{n} Ergebnisse nachgerechnet, {f} falsch'); raise SystemExit(f > 0)
