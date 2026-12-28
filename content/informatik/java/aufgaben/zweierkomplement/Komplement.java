public class Komplement {
  /** Wert einer Binärzahl im Zweierkomplement, z. B. "1101" ergibt -3. */
  public static int wert(String bits) {
    int wert = 0;
    for (int i = 0; i < bits.length(); i++) {
      int stelle = bits.length() - 1 - i;
      if (bits.charAt(i) == '1') {
        int gewicht = 1 << stelle;
        if (i == 0) {
          wert = wert - gewicht;
        } else {
          wert = wert + gewicht;
        }
      }
    }
    return wert;
  }

  /** Zweierkomplement-Darstellung von zahl mit n Stellen. */
  public static String bits(int zahl, int n) {
    if (zahl < 0) {
      zahl = zahl + (1 << n);
    }
    String s = "";
    for (int i = 0; i < n; i++) {
      s = (zahl % 2) + s;
      zahl = zahl / 2;
    }
    return s;
  }
}
