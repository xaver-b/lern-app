public class Punkt {
  public double x;
  public double y;

  public Punkt(double x, double y) {
    this.x = x;
    this.y = y;
  }

  /** Quadrat des Abstands. Zum Vergleichen reicht das. */
  public double abstandQuadrat(Punkt p) {
    return (x - p.x) * (x - p.x) + (y - p.y) * (y - p.y);
  }
}
