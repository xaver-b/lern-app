import java.util.Arrays;

public class Mergesort {
  public static int[] sortieren(int[] feld) {
    if (feld.length <= 1) {
      return feld;
    }
    int mitte = feld.length / 2;
    int[] links = sortieren(Arrays.copyOfRange(feld, 0, mitte));
    int[] rechts = sortieren(Arrays.copyOfRange(feld, mitte, feld.length));
    return mischen(links, rechts);
  }

  /** Mischt zwei sortierte Felder zu einem sortierten Feld. */
  public static int[] mischen(int[] links, int[] rechts) {
    int[] ergebnis = new int[links.length + rechts.length];
    int l = 0;
    int r = 0;
    for (int i = 0; i < ergebnis.length; i++) {
      if (r == rechts.length || (l < links.length && links[l] <= rechts[r])) {
        ergebnis[i] = links[l];
        l++;
      } else {
        ergebnis[i] = rechts[r];
        r++;
      }
    }
    return ergebnis;
  }
}
