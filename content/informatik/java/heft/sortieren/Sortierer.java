public class Sortierer {
  //# bubble
  public static void bubblesort(int[] feld) {
    for (int i = 0; i < feld.length - 1; i++) { //@b1
      for (int j = 0; j < feld.length - 1 - i; j++) { //@b2
        if (feld[j] > feld[j + 1]) { //@b3
          int merke = feld[j]; //@b4
          feld[j] = feld[j + 1]; //@b5
          feld[j + 1] = merke; //@b6
        }
      }
    }
  }
  //# ende

  //# merge
  public static int[] mergesort(int[] feld) {
    if (feld.length <= 1) { //@m1
      return feld; //@m2
    }
    int mitte = feld.length / 2; //@m3
    int[] links = mergesort(java.util.Arrays.copyOfRange(feld, 0, mitte)); //@m4
    int[] rechts = mergesort(java.util.Arrays.copyOfRange(feld, mitte, feld.length)); //@m5
    return mischen(links, rechts); //@m6
  }

  private static int[] mischen(int[] links, int[] rechts) {
    int[] ergebnis = new int[links.length + rechts.length];
    int l = 0;
    int r = 0;
    for (int i = 0; i < ergebnis.length; i++) {
      if (r == rechts.length || (l < links.length && links[l] <= rechts[r])) { //@m7
        ergebnis[i] = links[l]; //@m8
        l++;
      } else {
        ergebnis[i] = rechts[r]; //@m9
        r++;
      }
    }
    return ergebnis;
  }
  //# ende

  //# binaer
  public static int binaereSuche(int[] sortiert, int gesucht) {
    int von = 0;
    int bis = sortiert.length - 1;
    while (von <= bis) {
      int mitte = (von + bis) / 2;
      if (sortiert[mitte] == gesucht) {
        return mitte;
      } else if (sortiert[mitte] < gesucht) {
        von = mitte + 1;
      } else {
        bis = mitte - 1;
      }
    }
    return -1;
  }
  //# ende

  //# zeit
  public static void main(String[] args) {
    for (int n = 1000; n <= 16000; n = n * 2) {
      int[] feld = new int[n];
      for (int i = 0; i < n; i++) {
        feld[i] = (int) (Math.random() * 1000000);
      }
      long start = System.nanoTime();
      bubblesort(feld);
      long dauer = System.nanoTime() - start;
      System.out.println(n + " Zahlen: " + dauer / 1000000 + " ms");
    }
  }
  //# ende
}
