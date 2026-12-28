stammt_ab(luise, alma).
stammt_ab(minna, alma).
stammt_ab(olga, luise).
stammt_ab(paula, olga).
sanftmuetig(alma).
sanftmuetig(olga).
sanftmuetig(paula).

nachkomme(X, Y) :- stammt_ab(X, Y).
nachkomme(X, Y) :- stammt_ab(X, Z), nachkomme(Z, Y).
