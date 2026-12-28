public class Netz {
  private boolean[][] matrix;
  private boolean[] besucht;

  public Netz(boolean[][] matrix) {
    this.matrix = matrix;
  }

  public boolean istErreichbar(int start, int ziel) {
    besucht = new boolean[matrix.length];
    return suche(start, ziel);
  }

  private boolean suche(int v, int ziel) {
    if (v == ziel) {
      return true;
    }
    besucht[v] = true;
    for (int n = 0; n < matrix.length; n++) {
      if (matrix[v][n] && !besucht[n]) {
        if (suche(n, ziel)) {
          return true;
        }
      }
    }
    return false;
  }
}
