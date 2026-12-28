farbe(rot).
farbe(gelb).
farbe(blau).

karte(A, B, C, D) :-
    farbe(A), farbe(B), A \= B,
    farbe(C), A \= C, B \= C,
    farbe(D), B \= D, C \= D.
