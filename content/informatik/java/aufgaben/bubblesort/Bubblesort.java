public class Bubblesort {
  /** Sortiert das Feld aufsteigend und gibt die Anzahl der Vergleiche zurück. */
  public static int sortieren(int[] feld) {
    int vergleiche = 0;
    boolean getauscht = true;
    for (int i = 0; i < feld.length - 1 && getauscht; i++) {
      getauscht = false;
      for (int j = 0; j < feld.length - 1 - i; j++) {
        vergleiche++;
        if (feld[j] > feld[j + 1]) {
          int merke = feld[j];
          feld[j] = feld[j + 1];
          feld[j + 1] = merke;
          getauscht = true;
        }
      }
    }
    return vergleiche;
  }
}
