elternteil(ida, karl).
elternteil(ida, lena).
elternteil(karl, mia).
elternteil(lena, noah).
elternteil(mia, otto).

grosselternteil(X, Z) :- elternteil(X, Y), elternteil(Y, Z).
geschwister(X, Y) :- elternteil(E, X), elternteil(E, Y), X \= Y.

vorfahr(X, Y) :- elternteil(X, Y).
vorfahr(X, Y) :- elternteil(X, Z), vorfahr(Z, Y).
