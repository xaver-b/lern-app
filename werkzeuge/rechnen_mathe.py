# Rechnet die Ergebnisse der Mathe-Aufgaben unabhängig nach. Aufruf: python3 werkzeuge/rechnen_mathe.py (braucht sympy und scipy)
from sympy import *
from scipy.stats import binom, norm
from math import comb, isclose
x, t, k, a, b, r, l, m = symbols('x t k a b r l m', real=True); A = symbols('A', positive=True)
R = Rational; fehler = []; n = 0
def g(name, ist, soll):
    global n; n += 1
    ok = simplify(sympify(ist) - sympify(soll)) == 0 if not isinstance(ist, (list, tuple, set, Matrix, Set)) else (list(ist) == list(soll) if isinstance(ist, (list, tuple, Matrix)) else ist == soll)
    if not ok: fehler.append(f'{name}: ist {ist}, soll {soll}')
def z(name, ist, soll, st):  # gerundet auf st Stellen
    global n; n += 1
    if abs(float(ist) - soll) > 0.5000001 * 10 ** -st: fehler.append(f'{name}: ist {float(ist):.7g}, soll {soll}')
V = lambda *v: Matrix(v)
_d = diff
def diff(f, v=None, o=1): return _d(f, v if v is not None else (x if x in f.free_symbols else list(f.free_symbols)[0]), o)
grad = lambda w: float(w * 180 / pi)
L = lambda f, v=x: set(solveset(f, v, S.Reals)) if isinstance(solveset(f, v, S.Reals), FiniteSet) else solveset(f, v, S.Reals)
E1 = E
# ganzrational
f = x**4/4 - 2*x**2; g('gr1', L(f), {0, 2*sqrt(2), -2*sqrt(2)}); g('gr1', L(diff(f)), {-2, 0, 2}); g('gr1', f.subs(x, 2), -4); g('gr1', L(diff(f, x, 2)), {2*sqrt(3)/3, -2*sqrt(3)/3})
for F, q, p, w in [(x**3-x**2+x+4, 3*x**2-2*x+1, 1, 5), (x**4/4-3*x**2+8, x**3-6*x, 2, 0), (x**3/3-x**2+x, (x-1)**2, 0, 0)]: g('gr2', diff(F), q); g('gr2', F.subs(x, p), w)
f = x**3 - 3*A**2*x; g('gr3', L(diff(f)), {A, -A}); g('gr3', f.subs(x, A), -2*A**3); g('gr3', diff(f).subs({x: 0, A: 2}), -12)
F = x**3/3-2*x**2+3*x+1; g('gr4', diff(F), x**2-4*x+3); g('gr4', F.subs(x, 1), R(7, 3)); g('gr4', F.subs(x, 3), 1)
f = x**3-3*x**2+k; g('gr5', f.subs(x, 2), k-4); g('gr5', diff(f).subs(x, 1), -3); g('gr5', f.subs({x: 1, k: 2}), 0)
f = x**3/4-3*x**2/4; g('grH', f.subs(x, 2), -1); g('grH', f.subs(x, 1), -R(1, 2)); g('grH', diff(f).subs(x, 1), -R(3, 4))
f = x**3-3*a*x; g('schar', f.subs(a, x**2), -2*x**3)
# efunktion
g('e1', diff((2*x-3)*exp(x)), (2*x-1)*exp(x)); g('e1', diff(x**2*exp(-x)), x*(2-x)*exp(-x)); g('e1', diff(exp(x**2+1)), 2*x*exp(x**2+1))
z('koffein', log(.5)/log(.87), 4.98, 2); z('koffein', 80*.87**6, 34.7, 1); z('koffein', log(.87), -.139, 3)
f = (x+1)*exp(-x); g('e3', diff(f), -x*exp(-x)); g('e3', diff(f, x, 2), (x-1)*exp(-x)); g('e3', f.subs(x, 1) + diff(f).subs(x, 1)*(x-1), -x/E+3/E); g('e3', diff(-(x+2)*exp(-x)), f)
f = x*exp(-A*x); g('e4', diff(f), (1-A*x)*exp(-A*x)); g('e4', f.subs(x, 1/A), 1/(A*E))
f = 10*t*exp(-t/2); g('e5', diff(f), (10-5*t)*exp(-t/2)); g('e5', diff(f, t, 2), (R(5, 2)*t-10)*exp(-t/2)); z('e5', f.subs(t, 2), 7.36, 2); z('e5', f.subs(t, .5), 3.89, 2); z('e5', f.subs(t, 1), 6.07, 2); g('e5', f.subs(t, 4)+diff(f).subs(t, 4)*4, 0); z('e5', f.subs(t, 8), 1.47, 2)
z('e6', log(2)/log(1.5), 1.71, 2); z('e6', log(2)/.2, 3.47, 2); z('e6', log(5)/(log(1.5)-.2), 7.83, 2); z('e6', 200*1.5**24/1e6, 3.37, 2)
for q, w, st in [(5, .84, 2), (10, .045, 3), (20, .000016, 6), (1, .37, 2)]: z('eTab', q**3/exp(q), w, st)
z('eTab', exp(20), 485165195, 0); z('eTab', exp(10), 22026, 0)
# sinuskosinus
f = x/2+sin(x); g('si3', [f.subs(x, 2*pi/3), f.subs(x, 4*pi/3)], [pi/3+sqrt(3)/2, 2*pi/3-sqrt(3)/2]); g('si3', f.subs(x, pi)+diff(f).subs(x, pi)*(x-pi), -x/2+pi); z('si3', pi/3+sqrt(3)/2, 1.91, 2); z('si3', 2*pi/3-sqrt(3)/2, 1.23, 2)
g('si1', diff(x**2*cos(x)), 2*x*cos(x)-x**2*sin(x)); g('si1', diff(-cos(2*x)/2), sin(2*x)); f = R(5, 2)+R(3, 2)*sin(pi/6*(t-1)); g('si4', f.subs(t, 4), 4); g('si4', diff(f).subs(t, 1), pi/4); z('si4', pi/4*100/60, 1.3, 1)
f = 32-30*cos(pi*t/5); g('si6', f.subs(t, R(10, 3)), 47); g('si6', diff(f), 6*pi*sin(pi*t/5)); z('si6', 6*pi, 18.8, 1); z('si6', 6*pi/60, .31, 2)
# binomial
w = [(0, .5), (2, .3), (5, .2)]; mu = sum(p*q for p, q in w); z('b1', mu, 1.6, 9); z('b1', sum((p-mu)**2*q for p, q in w), 3.64, 9); z('b1', sqrt(3.64), 1.91, 2)
g('b2', comb(12, 3), 220); g('b2', R(comb(5, 2)*7, 220), R(7, 22)); z('b2', 7/22, .318, 3)
z('b4', binom.pmf(8, 10, .8), .302, 3); z('b4', binom.sf(8, 10, .8), .376, 3); z('b4', sqrt(1.6), 1.26, 2)
for i, w in enumerate([.0120, .0555, .1255]): z('b5', binom.pmf(i, 53, .08), w, 4)
q = sum((3-i)*binom.pmf(i, 53, .08) for i in range(3)); z('b5', binom.cdf(2, 53, .08), .193, 3); z('b5', q, .273, 3); z('b5', 2120-160*q, 2076, 0)
g('b6', R(4*comb(16, 2), comb(20, 3)), R(8, 19)); z('b6', 8/19, .421, 3); z('b6', log(.05)/log(.96), 73.4, 1)
# signifikanztest
z('s', binom.sf(14, 100, .1), .073, 3); z('s', binom.sf(15, 100, .1), .040, 3); z('s2', binom.sf(8, 10, .5), .0107, 4); z('s2', binom.cdf(8, 10, .8), .624, 3)
for nn, p, kk, w in [(100,.1,14,.9274),(100,.1,15,.9601),(100,.1,16,.9794),(100,.2,15,.1285),(200,.3,48,.0359),(200,.3,49,.0506),(50,.5,30,.9405),(50,.5,31,.9675),(50,.5,32,.9836),(50,.7,31,.1406),(100,.6,51,.0423),(100,.6,52,.0638),(100,.6,67,.9385),(100,.6,68,.9602)]: z(f's {nn} {p} {kk}', binom.cdf(kk, nn, p), w, 4)
# gebrochen
g('g1', diff((3*x-1)/(x+2)), 7/(x+2)**2); g('g1', diff(x/(x**2+4)), (4-x**2)/(x**2+4)**2); g('g1', diff(5/(2*x-1)), -10/(2*x-1)**2); g('g1', diff((x**2-3)/x), 1+3/x**2)
g('g2', L(x+1-2/x), {1, -2}); f = (x**2+3)/(x-1); g('g3', f, x+1+4/(x-1)); g('g3', L(diff(f)), {3, -1}); g('g3', [f.subs(x, -1), f.subs(x, 3)], [-2, 6])
f = exp(x)/x; g('g4', diff(f), (x-1)*exp(x)/x**2); g('g4', f.subs(x, 2)+diff(f).subs(x, 2)*(x-2), E**2/4*x)
f = x/2+2+8/x; g('g5', diff(f).subs(x, 4), 0); g('g5', f.subs(x, 4), 6); f = a*x/(x**2+1); g('g6', diff(f), a*(1-x**2)/(x**2+1)**2)
# wurzel
y = symbols('y', positive=True)
for p, q in [(4*sqrt(y), 2/sqrt(y)), (cbrt(y), 1/(3*cbrt(y**2))), (y**2*sqrt(y), R(5, 2)*y*sqrt(y)), (1/sqrt(y), -1/(2*y*sqrt(y))), (sqrt(y**2+9), y/sqrt(y**2+9))]: g('w1', diff(p, y), q)
f = x*sqrt(4-x); g('w3', diff(f), (8-3*x)/(2*sqrt(4-x))); g('w3', f.subs(x, R(8, 3)), 16*sqrt(3)/9); z('w3', 16*sqrt(3)/9, 3.08, 2); z('w', 3.57/4, .89, 2); z('w', 3.57/20, .18, 2)
f = sqrt(x**2+1)-x; g('w6', f.subs(x, (1-y**2)/(2*y)).rewrite(Abs), sqrt(((1-y**2)/(2*y))**2+1)-(1-y**2)/(2*y)); z('w6', f.subs(x, (1-R(9, 100))/(R(6, 10))), .3, 9)
# logarithmus
for p, q in [(log(y**2+1), 2*y/(y**2+1)), (y**2*log(y), 2*y*log(y)+y), (log(y)/y, (1-log(y))/y**2), (log(y)**2, 2*log(y)/y), (y*log(y), log(y)+1)]: g('ln1', diff(p, y), q)
f = y*(log(y)-a); g('ln5', f.subs(y, exp(a-1)), -exp(a-1)); g('ln5', diff(f, y).subs(y, exp(a-1)), 0); z('ln6', 10*log(2)/log(10), 3.01, 2); g('ln6', simplify(10*log(Integer(10)**8)/log(10)), 80); z('ln', log(10**6), 13.8, 1)
f = y*log(y); g('lnH', f.subs(y, 1/E), -1/E); g('lnH', diff(log(x**2+1), x, 2), (2-2*x**2)/(x**2+1)**2)
# vektoren
u, v = V(2, 1, -2), V(0, 3, 4); g('v2', u.dot(v), -5); z('v2', grad(acos(-R(1, 3))), 109.5, 1)
AB, AC = V(2, 2, 1), V(-1, 2, -2); g('v3', AB.dot(AC), 0); g('v3', AB.cross(AC), V(-6, 3, 6)); g('v3', V(3, 3, 1)+AC, V(2, 5, -1))
AB, AD, AS = V(-4, 4, 0), V(-4, -4, 0), V(-4, 0, 6); g('v4', AB.cross(AS), V(24, 24, 16)); g('v4', AB.cross(AS).norm()/2, 4*sqrt(22)); z('v4', 4*sqrt(22), 18.8, 1); g('v4', AD.dot(AB.cross(AS)), -192)
PQ, PR = V(6, 0, 1), V(2, 5, -1); g('v5', PQ.cross(PR), V(-5, 8, 30)); z('v5', grad(acos(PQ.dot(PR)/PQ.norm()/PR.norm())), 70.7, 1); z('v5', PQ.dot(PR)/PQ.norm()/PR.norm(), .330, 3); z('v5', sqrt(989)/2, 15.7, 1); z('v5', grad(asin(2/sqrt(45))), 17.3, 1)
z('v6', grad(acos(R(1, 3))), 70.5, 1); g('vH', V(1, 2, 2).cross(V(2, 0, 1)), V(2, 3, -4)); z('vH', sqrt(29)/2, 2.69, 2); g('vQ', V(1, 2, 0).cross(V(3, 0, 1)), V(2, -1, -6)); g('vH2', V(1, 1, 5).dot(V(3, 0, 0).cross(V(0, 4, 0))), 60)
# integral
I = integrate
g('i1', I(3*x**2-2*x, (x, 1, 2)), 4); g('i1', I(exp(2*x), (x, 0, log(2))), R(3, 2)); g('i1', I(sin(x), (x, 0, pi)), 2); g('i1', I(4*x/(2*x**2+1), (x, 0, 1)), log(3)); g('i1', I(sqrt(2*x+1), (x, 0, 4)), R(26, 3))
g('i3', I(x**3-9*x, (x, -3, 0)), R(81, 4)); g('i3', I(-x**2+2*x, (x, 0, 2)), R(4, 3)); g('i4', I(2*x*exp(-x**2), (x, 0, oo)), 1); z('i4', sqrt(log(2)), .83, 2)
rr = t**2/2-5*t+8; g('i5', L(rr, t), {2, 8}); g('i5', I(rr, (t, 0, 10)), -R(10, 3)); g('i5', 50+I(rr, (t, 0, 8)), R(118, 3)); z('i5', 118/3, 39.3, 1); z('i5', 50-10/3, 46.7, 1)
g('i6', diff(x/2-sin(x)*cos(x)/2), sin(x)**2); g('i6', pi*I((2+sin(x))**2, (x, 0, 2*pi)), 9*pi**2); z('i6', 9*pi**2, 88.8, 1); z('i6', 9*pi**2*125/1000, 11.1, 1)
g('iH', I(x+2-x**2, (x, -1, 2)), R(9, 2)); g('iH', I(20-4*t, (t, 0, 5)), 50); g('iH', I(1/x**2, (x, 1, oo)), 1); g('iQ', pi*I(x, (x, 0, 4)), 8*pi)
# normalverteilung
Ph = lambda q, mu=0, s=1: norm.cdf(q, mu, s)
z('n', Ph(1)-Ph(-1), .683, 3); z('n', Ph(2)-Ph(-2), .954, 3); z('n', Ph(3)-Ph(-3), .997, 3); z('n', 2*Ph(1.64)-1, .9, 2); z('n', 2*Ph(1.96)-1, .95, 3); z('n', 2*Ph(2.58)-1, .99, 3)
z('n1', Ph(-1), .159, 3); z('n1', Ph(2)-Ph(-1), .819, 3); z('n3', Ph(40.5, 40, .2)-Ph(39.7, 40, .2), .927, 3); z('n3', .3/2.58, .116, 3); p = 1-Ph(212, 200, 5); z('n5', p, .0082, 4); z('n5', .9918**100, .439, 3); z('n5', 100*.0082*.9918**99, .363, 3); z('n5', Ph(3.09), .999, 3); z('n6', Ph(10.5249, 8, 3), .8, 4); z('n6', Ph(5, 8, 3), .16, 2)
phi_ = exp(-x**2/2)/sqrt(2*pi); g('n4', diff(phi_, x, 2), (x**2-1)*phi_)
# ebenen
def hnf(n_, c, P): return Abs(V(*n_).dot(V(*P))+c)/V(*n_).norm()
g('l1', V(2, 1, -1).cross(V(-1, 2, 1)), V(3, -1, 5)); g('l2', 2*V(1, 2, 0)-3*V(0, 1, 1), V(2, 1, -3))
g('l3', V(1, -1, 2).cross(V(2, 1, 1)), V(-3, 3, 3)); g('l3', hnf((-1, 1, 1), -1, (2, 3, 6)), 2*sqrt(3)); z('l3', 2*sqrt(3), 3.46, 2)
g('l4', hnf((1, 2, -2), 3, (4, 3, -2)), R(17, 3)); P = V(4, 3, -2); N = V(1, 2, -2); g('l4', P-R(17, 9)*N, V(R(19, 9), -R(7, 9), R(16, 9))); g('l4', P-R(34, 9)*N, V(R(2, 9), -R(41, 9), R(50, 9)))
s_ = V(0, -R(3, 2), 0)+l*V(1, R(1, 2), 1); g('l4', simplify(N.dot(s_)+3), 0); g('l4', s_[0]-s_[2], 0); g('l4', N.dot(V(1, 0, -1))/N.norm()/sqrt(2), 1/sqrt(2))
g('l5', V(6, 0, 0).cross(V(0, 4, 3)), V(0, -18, 24)); z('l5', grad(acos(R(4, 5))), 36.9, 1); T = V(1, -1, 8)+R(31, 18)*V(1, 2, -3); g('l5', T, V(R(49, 18), R(22, 9), R(17, 6))); g('l5', -3*T[1]+4*T[2]-4, 0); g('l5', hnf((0, -3, 4), -14, (0, 0, 1)), 2)
M = V(1, 2, 3); g('l6', (V(5, 6, 1)-M).norm(), 6); g('l6', hnf((2, 1, 2), 2, M), 4); g('l6', M-R(4, 3)*V(2, 1, 2), V(-R(5, 3), R(2, 3), R(1, 3))); g('l6', V(2, 2, -1).dot(V(5, 6, 1)), 21)
g('lH', V(1, 1, 0).cross(V(0, 2, 1)), V(1, -1, 2))
# analysisanwenden
f = -2*x**3+6*x; g('x1', [f.subs(x, 1), diff(f).subs(x, 1)], [4, 0]); f = (3*x+2)*exp(-x); g('x1', [f.subs(x, 0), diff(f).subs(x, 0)], [2, 1])
g('x2', L(diff(x*(24-2*x))), {6}); z('x3', cbrt(250/pi), 4.30, 2)
f = -x**3/16+3*x**2/8; g('x4', [f.subs(x, 0), diff(f).subs(x, 0), f.subs(x, 4), diff(f).subs(x, 4), diff(f).subs(x, 2)], [0, 0, 2, 0, R(3, 4)])
f = 4*exp(-A*x**2); g('x5', diff(f, x, 2), 8*A*(2*A*x**2-1)*exp(-A*x**2)); g('x5', (2*x*f).subs(x, 1/sqrt(2*A)).subs(A, 2/E), 4)
f = 100*t*exp(-t/2); FF = -200*(t+2)*exp(-t/2); g('x6', diff(FF), f); z('x6', f.subs(t, 2), 74, 0); z('x6', FF.subs(t, 10)-FF.subs(t, 0), 384, 0); z('x6', f.subs(t, 4.7), 44.8, 1); z('x6', f.subs(t, 4), 54, 0); z('x6', FF.subs(t, 4)+400, 238, 0); z('x6', f.subs(t, 10), 7, 0)
f = x**3-3*x+1; g('xH', [f.subs(x, 0), diff(f).subs(x, 0), diff(f).subs(x, 1)], [1, -3, 0]); f = x*(12-2*x)**2; g('xH', diff(f), (12-2*x)*(12-6*x)); g('xH', f.subs(x, 2), 128); g('xH', diff(log(x**2+A), x, 2), 2*(A-x**2)/(x**2+A)**2)
# Abitur 1
f = (x-2)*exp(x); g('m1-1', [diff(f).subs(x, 1), f.subs(x, 1)], [0, -E]); g('m1-1', I(f, (x, 2, 3)), E**2); g('m1-2', I(x**2/2-2, (x, 0, 2*sqrt(3))), 0); g('m1-4', V(3, 0, 1)+V(1, 2, 2), V(4, 2, 3)); g('m1-4', ((V(3, 0, 1)-V(2, 4, 2)).norm())/2, 3*sqrt(2)/2)
g('m1-5', I(3*sin(x/2)+2, (x, 0, 4*pi)), 8*pi); z('m1-7', binom.pmf(2, 5, .2), .2048, 6); z('m1-7', Ph(8, 10, sqrt(5.65)), .2, 3); g('m1-9', hnf((2, -1, 2), -6, (4, -1, 3)), 3)
f = x**2*exp(1-x); g('m1-11', diff(f, x, 2), (x**2-4*x+2)*exp(1-x)); FF = -(x**2+2*x+2)*exp(1-x); g('m1-11', diff(FF), f); g('m1-11', FF.subs(x, 0), -2*E); z('m1-11', 2000/E, 736, 0); z('m1-11', 500*(FF.subs(x, 4)-FF.subs(x, 0)), 2071, 0); z('m1-11', f.subs(x, 3), 1.22, 2); z('m1-11', f.subs(x, 4), .80, 2); z('m1-11', f.subs(x, 2-sqrt(2)), .5193, 3); z('m1-11', f.subs(x, 2+sqrt(2)), 1.0425, 3)
z('m1-12', binom.pmf(15, 50, .3), .122, 3); z('m1-12', binom.cdf(19, 50, .3), .9152, 4); z('m1-12', log(.01)/log(.7), 12.9, 1)
for kk, p, w in [(34, .3, .0283), (35, .3, .0429), (36, .3, .0627), (35, .2, .8683)]: z(f'm1-12 {kk} {p}', binom.cdf(kk, 150, p), w, 4)
g('m1-13', V(0, 6, 0).cross(V(-3, 3, 4)), V(24, 0, 18)); z('m1-13', grad(acos(R(3, 5))), 53.1, 1); g('m1-13', hnf((4, 0, 3), -24, (3, 3, R(3, 2))), R(3, 2)); g('m1-13', 4*R(9, 2)+3*2, 24); z('m1-13', grad(asin(1/sqrt(5))), 26.6, 1)
# Abitur 2
f = (2*x+1)/(x-1); g('m2-1', f.subs(x, 2)+diff(f).subs(x, 2)*(x-2), -3*x+11); f = x**3-A*x**2; g('m2-2', f.subs(x, 2*A/3), -4*A**3/27); g('m2-2', I(f, (x, 0, A)), -A**4/12); g('m2-3', R(16, 81)+4*R(1, 3)*R(8, 27), R(16, 27)); g('m2-4', hnf((1, 1, -2), 9, (1, 0, 2)), sqrt(6)); g('m2-8', R(3*10, 70), R(3, 7))
f = y-A*log(y); g('m2-11', f.subs(y, A), A-A*log(A)); g('m2-11', I(2*log(y), (y, 1, E)), 2); z('m2-11', 7.8*pi/365, .0671, 4); z('m2-11', 12.2+7.8/pi, 14.7, 1); g('m2-11', I(R(61, 5)+R(39, 10)*sin(2*pi/365*(t-80)), (t, 80, R(525, 2)))*2/365, R(61, 5)+R(39, 5)/pi)
z('m2-12', Ph(560, 500, 40)-Ph(480, 500, 40), .625, 3); z('m2-12', 500-1.64*40, 434, 0); z('m2-12', .96**25, .360, 3); z('m2-12', binom.cdf(1, 25, .04), .736, 3); z('m2-12', 25*.04*.96**24, .375, 3); z('m2-12', binom.pmf(3, 10, .96**25), .246, 3); z('m2-12', binom.cdf(9, 400, .04), .040, 3)
P1, P2 = V(-20+8*t, -10+4*t, 8-t), V(10-4*t, -20+8*t, 5+t); D = P2-P1; g('m2-13', D, V(30-12*t, -10+4*t, -3+2*t)); g('m2-13', expand(D.dot(D)), expand(160*(t-R(5, 2))**2+4*(t-R(3, 2))**2)); z('m2-13', 812/328, 2.48, 2); z('m2-13', sqrt(D.dot(D).subs(t, R(812, 328))), 1.98, 2); g('m2-13', expand(P1.dot(P1))-225, 81*t**2-416*t+339); q = sorted(solve(81*t**2-416*t+339, t)); z('m2-13', q[0], 1.02, 2); z('m2-13', q[1], 4.12, 2); z('m2-13', grad(asin(R(1, 9))), 6.4, 1)
print(f'{n} Ergebnisse nachgerechnet,', 'alle stimmen.' if not fehler else f'{len(fehler)} Abweichungen:'); print(*fehler, sep='\n'); raise SystemExit(bool(fehler))
