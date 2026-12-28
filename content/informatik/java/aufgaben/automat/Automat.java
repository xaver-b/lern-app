public class Automat {
  private String alphabet;
  private int[][] tabelle; // tabelle[zustand][Nummer des Zeichens] = Folgezustand
  private boolean[] endzustand;

  public Automat(String alphabet, int[][] tabelle, boolean[] endzustand) {
    this.alphabet = alphabet;
    this.tabelle = tabelle;
    this.endzustand = endzustand;
  }

  /** Startzustand ist 0. Zeichen außerhalb des Alphabets führen zu false. */
  public boolean akzeptiert(String wort) {
    int zustand = 0;
    for (int i = 0; i < wort.length(); i++) {
      int nummer = alphabet.indexOf(wort.charAt(i));
      if (nummer == -1) {
        return false;
      }
      zustand = tabelle[zustand][nummer];
    }
    return endzustand[zustand];
  }

  /** Zählt alle Wörter genau dieser Länge, die akzeptiert werden. */
  public int anzahlWoerter(int laenge) {
    return zaehlen(0, laenge);
  }

  private int zaehlen(int zustand, int rest) {
    if (rest == 0) {
      return endzustand[zustand] ? 1 : 0;
    }
    int summe = 0;
    for (int folge : tabelle[zustand]) {
      summe = summe + zaehlen(folge, rest - 1);
    }
    return summe;
  }
}
