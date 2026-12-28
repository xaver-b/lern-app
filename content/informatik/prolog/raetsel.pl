tier(hund).
tier(katze).
tier(vogel).

loesung(Ada, Bea, Cem) :-
    tier(Ada), tier(Bea), tier(Cem),
    Ada \= Bea, Ada \= Cem, Bea \= Cem,
    Ada \= hund,
    Bea \= hund,
    Bea \= vogel.
