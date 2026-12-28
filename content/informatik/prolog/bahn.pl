strecke(ahof, birk).
strecke(birk, cella).
strecke(cella, dorn).
strecke(birk, eich).

erreichbar(X, Y) :- strecke(X, Y).
erreichbar(X, Y) :- strecke(X, Z), erreichbar(Z, Y).
