public class Rucksack {
  /** Brute-Force: bester Gesamtwert mit den Gegenständen ab Nummer i. */
  public static int besterWert(int[] gewicht, int[] wert, int i, int platz) {
    if (i == gewicht.length) {
      return 0;
    }
    int ohne = besterWert(gewicht, wert, i + 1, platz);
    if (gewicht[i] > platz) {
      return ohne;
    }
    int mit = wert[i] + besterWert(gewicht, wert, i + 1, platz - gewicht[i]);
    return Math.max(mit, ohne);
  }

  /** Greedy: nimmt immer den passenden Gegenstand mit dem höchsten Wert pro Kilogramm. */
  public static int greedy(int[] gewicht, int[] wert, int platz) {
    boolean[] benutzt = new boolean[gewicht.length];
    int summe = 0;
    int bester = 0;
    while (bester != -1) {
      bester = -1;
      for (int i = 0; i < gewicht.length; i++) {
        if (!benutzt[i] && gewicht[i] <= platz) {
          if (bester == -1 || (double) wert[i] / gewicht[i] > (double) wert[bester] / gewicht[bester]) {
            bester = i;
          }
        }
      }
      if (bester != -1) {
        benutzt[bester] = true;
        platz = platz - gewicht[bester];
        summe = summe + wert[bester];
      }
    }
    return summe;
  }
}
