public class Rekursion {
  //# fakultaet
  static int fakultaet(int n) { //@auf
    if (n == 0) { //@if
      return 1; //@ab
    }
    return n * fakultaet(n - 1); //@rek
  }
  //# ende

  //# fakultaetIterativ
  static int fakultaetIterativ(int n) {
    int ergebnis = 1;
    for (int i = 2; i <= n; i++) {
      ergebnis = ergebnis * i;
    }
    return ergebnis;
  }
  //# ende

  //# ggt
  static int ggt(int a, int b) { //@auf
    if (b == 0) { //@if
      return a; //@ab
    }
    return ggt(b, a % b); //@rek
  }
  //# ende

  //# fib
  static int fib(int n) { //@auf
    if (n <= 1) { //@if
      return n; //@ab
    }
    return fib(n - 1) + fib(n - 2); //@rek
  }
  //# ende

  //# hanoi
  static void hanoi(int n, char von, char ueber, char nach) { //@auf
    if (n > 0) { //@if
      hanoi(n - 1, von, nach, ueber); //@r1
      System.out.println("Scheibe " + n + ": " + von + " -> " + nach); //@zug
      hanoi(n - 1, ueber, von, nach); //@r2
    }
  }
  //# ende

  //# quadrate
  /** Gibt Ort und Größe jedes Quadrats aus und liefert die Anzahl der Quadrate. */
  static int quadrate(double x, double y, double seite) {
    if (seite < 10) {
      return 0;
    }
    System.out.println("Quadrat bei (" + x + ", " + y + "), Seite " + seite);
    double h = seite / 2;
    return 1 + quadrate(x + seite, y, h) + quadrate(x, y + seite, h);
  }
  //# ende

  //# flaeche
  static double flaeche(double seite) {
    if (seite < 10) {
      return 0;
    }
    return seite * seite + 2 * flaeche(seite / 2);
  }
  //# ende
}
