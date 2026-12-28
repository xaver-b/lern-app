public class Sat {
  //# formel
  // f = (a oder b) und (nicht a oder b) und (nicht a oder nicht b)
  static boolean formel(boolean a, boolean b) {
    return (a || b) && (!a || b) && (!a || !b);
  }

  /** Probiert alle Belegungen durch (Brute-Force). */
  static boolean erfuellbar() {
    boolean[] werte = {false, true};
    for (boolean a : werte) {
      for (boolean b : werte) {
        if (formel(a, b)) {
          return true;
        }
      }
    }
    return false;
  }
  //# ende
}
