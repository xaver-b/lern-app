"""Rechnet die Zahlen der Wirtschaftsaufgaben unabhängig nach: python3 werkzeuge/rechnen_wirtschaft.py"""
n = falsch = 0
def r(name, gerechnet, im_text, tol=0.006):
    global n, falsch
    n += 1
    if abs(gerechnet - im_text) > max(tol * abs(im_text), 1e-9): falsch += 1; print('FALSCH', name, gerechnet, im_text)
be = lambda F, p, v: F / (p - v)
# BWL
r('Quiz BE', be(12000, 50, 30), 600); r('Quiz EKR', 60000 / 500000 * 100, 12); r('Fehler BE', be(8000, 25, 15), 800); r('Amort', 90000 / 30000, 3)
r('Lastenrad BE', be(90000, 3300, 1800), 60); r('Lastenrad G', 150 * 1500 - 90000, 135000); r('Graph E', 60 * 3.3, 198); r('Graph K', 90 + 60 * 1.8, 198); r('Graph Max', 150 * 3.3, 495)
r('Flasche a', be(24000, 19, 7), 2000); r('Flasche a G', 5000 * 12 - 24000, 36000); r('Flasche b', be(24000, 19, 9), 2400); r('Flasche b G', 5000 * 10 - 24000, 26000); r('Flasche c', be(24000, 21, 9), 2000)
r('A Gewinn', 70000 - 44000 - 80000 / 5, 10000); r('A Amort', 80000 / 26000, 3.1, .01); r('B Gewinn', 85000 - 52000 - 120000 / 6, 13000); r('B Amort', 120000 / 33000, 3.6, .011)
for t, u, g, e, f, a, b, c in [('X', 4, .32, 2, .5, 8, 16, 80), ('Y', 10, .4, 1.6, 6.4, 4, 25, 20)]: r(t + 'UR', g / u * 100, a); r(t + 'EK', g / e * 100, b); r(t + 'Quote', e / (e + f) * 100, c)
r('Heft BE', be(150, 5, 2), 50); r('Heft BE y', 5 * 50, 250)
# Konjunktur
r('Quiz Wachstum', 60 / 4000 * 100, 1.5); r('nominal', 20 / 500 * 100, 4); r('real', (1.04 / 1.025 - 1) * 100, 1.46)
# Wachstum
r('BIP Quiz', 2200 + 900 + 950 + 1800 - 1650, 4200); r('ALQ', 2.4 / 40 * 100, 6); r('BIP A', 1500 + 600 + 650 + 100, 2850); r('Export', 110 / 2850 * 100, 3.9, .011)
r('Schulden', 2600 / 4000 * 100, 65); r('Defizit', 100 / 4000 * 100, 2.5); r('neu', 2700 / (4000 * 1.04) * 100, 64.9); r('Pakete gleich teuer', 3 * .5, 1.5); r('CO2 x', (9 - 3) / 1.6, 3.75); r('CO2 p', 3 + .8 * 3.75, 6)
# Soziales
r('RV Hälfte', 3000 * .093, 279); s = [4000 * .093, 4000 * .0875, 4000 * .018, 4000 * .013]
for a, b in zip(s, [372, 350, 72, 52]): r('Beitrag', a, b)
r('Summe', sum(s), 846); r('Prozent', sum(s) / 40, 21.15); r('Rente a', 1400 * 50 / 350000 * 100, 20); r('Rente b', 1400 * 70 / 350000 * 100, 28); r('Rente c', .2 * 350000 / 70, 1000)
# Recht
r('Mitverschulden', 1200 * .75, 900); r('Minderung', 80 * 75 / 100, 60); r('Unfall', 300 + 500, 800); r('TS', 40 * 30, 1200); r('TS A', 60 * 1500 / 30, 3000); r('TS B', 60 * 6000 / 30, 12000)
import datetime as d
r('Widerruf', (d.date(2026, 10, 5) + d.timedelta(14)).day, 19, 0); r('Widerruf Abi', (d.date(2026, 7, 1) + d.timedelta(14)).day, 15, 0)
# Geld
r('Inflation', 3 / 120 * 100, 2.5); r('Warenkorb', .3 * 6 + .15 * 4 - .15 * 2 + .4 * 1, 2.5); r('Warenkorb Quiz', .2 * 10, 2); r('Rentnerin', 20000 * (1 - 1.01 / 1.06), 1000, .06); r('Markt x', 5.5 / 1.6, 3.44); r('Markt p', 1 + .8 * 5.5 / 1.6, 3.75)
# Außenhandel
r('LB Quiz', 1500 - 1300 - 40 + 100 - 60, 200); r('LB A', 80 - 30 + 35 - 10, 75); r('Maschine', 220000 * 1.1, 242000); r('Öl', 88000 / 1.1, 80000); r('Öl teurer', 88 / 80, 1.1)
r('Devisen x', 8.8 / 1.4, 6.29); r('Devisen p', 1 + .7 * 8.8 / 1.4, 5.4); r('Zoll S', (3.8 - 1) / .8, 3.5); r('Zoll D', (9 - 3.8) / .8, 6.5); r('Auto', 40000 * 1.2, 48000)
# Abitur 1
r('V BE', be(3.6e6, 2500, 1500), 3600); r('V G', 5200 * 1000 - 3.6e6, 1.6e6); r('V UR', 1.6 / 13 * 100, 12.3); r('V U', 5200 * 2500, 13e6); r('V EK', 1.6 / 4 * 100, 40)
r('L BE', be(3.6e6, 2500, 1600), 4000); r('L G', 4300 * 900 - 3.6e6, 270000); r('L U', 4300 * 2500, 10.75e6); r('L UR', .27 / 10.75 * 100, 2.5); r('L EK', .27 / 4 * 100, 6.75); r('Absatz', 900 / 5200 * 100, 17, .02)
r('Ersparnis', 4300 * 150, 645000); r('Zusatz', 645000 - 1.2e6 / 8, 495000); r('Amort', 1.2e6 / 645000, 1.9, .03); r('Akku', 200 / 700 * 100, 29, .02)
# Abitur 2
r('EKR alt', 27 / 3, 9); r('Kredit', 270 + 180 - .06 * 2000, 330); r('Kredit EKR', 330 / 30, 11); r('Aktien EKR', 450 / 50, 9); r('Investition', 180 / 20, 9); r('LB', 580 - 520, 60); r('LB2', 70 - 20 + 25 - 15, 60); r('Kaffee', 1.2 / 1, 1.2); r('Kurs x alt', 1 / .2, 5); r('Kurs x neu', 1.4 / .2, 7); r('Kurs neu', 1.7 - .7, 1)
print(f'{n} Ergebnisse nachgerechnet, {falsch} falsch')
