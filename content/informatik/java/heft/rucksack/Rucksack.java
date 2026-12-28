public class Rucksack {
  //# brute
  private int[] gewicht;
  private int[] wert;

  /** Bester Gesamtwert mit den Gegenständen ab Nummer i bei restlichem Platz. */
  public int besterWert(int i, int platz) {
    if (i == gewicht.length) { //@r1
      return 0; //@r2
    }
    int ohne = besterWert(i + 1, platz); //@r3
    if (gewicht[i] > platz) { //@r4
      return ohne; //@r5
    }
    int mit = wert[i] + besterWert(i + 1, platz - gewicht[i]); //@r6
    return Math.max(mit, ohne); //@r7
  }
  //# ende

  public Rucksack(int[] gewicht, int[] wert) {
    this.gewicht = gewicht;
    this.wert = wert;
  }
}
