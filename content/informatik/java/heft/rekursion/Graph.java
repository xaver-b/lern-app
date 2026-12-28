public class Graph {
  //# graph
  private String[] knoten;
  private boolean[][] matrix;
  private boolean[] besucht;

  public void tiefensucheStarten(int start) {
    besucht = new boolean[knoten.length];
    tiefensuche(start);
  }

  private void tiefensuche(int v) { //@auf
    besucht[v] = true; //@mark
    System.out.println(knoten[v]);
    for (int n = 0; n < knoten.length; n++) { //@for
      if (matrix[v][n] && !besucht[n]) { //@if
        tiefensuche(n); //@rek
      }
    }
  } //@ende
  //# ende

  //# zaehlen
  public int erreichbareZaehlen(int start) {
    besucht = new boolean[knoten.length];
    return zaehle(start);
  }

  private int zaehle(int v) {
    besucht[v] = true;
    int anzahl = 1;
    for (int n = 0; n < knoten.length; n++) {
      if (matrix[v][n] && !besucht[n]) {
        anzahl = anzahl + zaehle(n);
      }
    }
    return anzahl;
  }
  //# ende

  public Graph(String[] knoten, boolean[][] matrix) {
    this.knoten = knoten;
    this.matrix = matrix;
  }
}
