public class Notenrechner {
  /** Notenpunkte 0 bis 15 in die Note 1 bis 6 umrechnen, -1 bei ungültiger Eingabe. */
  public static int note(int punkte) {
    if (punkte < 0 || punkte > 15) {
      return -1;
    }
    if (punkte == 0) {
      return 6;
    }
    return 5 - (punkte - 1) / 3;
  }

  /** Durchschnitt aller gültigen Punktzahlen, 0 wenn es keine gibt. */
  public static double durchschnitt(int[] punkte) {
    int summe = 0;
    int anzahl = 0;
    for (int i = 0; i < punkte.length; i++) {
      if (punkte[i] >= 0 && punkte[i] <= 15) {
        summe = summe + punkte[i];
        anzahl++;
      }
    }
    if (anzahl == 0) {
      return 0;
    }
    return (double) summe / anzahl;
  }
}
