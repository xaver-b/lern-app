public class Gebaeude {
  private String[] raum;
  private boolean[][] matrix;
  private boolean[] istAusgang;
  private boolean[] besucht;

  public Gebaeude(String[] raum, boolean[][] matrix, boolean[] istAusgang) {
    this.raum = raum;
    this.matrix = matrix;
    this.istAusgang = istAusgang;
  }

  //# loesung
  public boolean ausgangErreichbar(int start) {
    besucht = new boolean[raum.length];
    return suche(start);
  }

  private boolean suche(int v) {
    if (istAusgang[v]) {
      return true;
    }
    besucht[v] = true;
    for (int n = 0; n < raum.length; n++) {
      if (matrix[v][n] && !besucht[n] && suche(n)) {
        return true;
      }
    }
    return false;
  }

  public void gefahrAusgeben() {
    for (int i = 0; i < raum.length; i++) {
      if (!ausgangErreichbar(i)) {
        System.out.println(raum[i]);
      }
    }
  }
  //# ende

  //# ausgaenge
  public void ausgaengeAusgeben(int start) {
    besucht = new boolean[raum.length];
    ausgaengeSuchen(start);
  }

  private void ausgaengeSuchen(int v) {
    besucht[v] = true;
    if (istAusgang[v]) {
      System.out.println(raum[v]);
    }
    for (int n = 0; n < raum.length; n++) {
      if (matrix[v][n] && !besucht[n]) {
        ausgaengeSuchen(n);
      }
    }
  }
  //# ende
}
