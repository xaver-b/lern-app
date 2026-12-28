public class Vorher {
  //# vorher
  public double p(double x, int a) {
    if (a < 14) {
      double e = x * 0.5;
      e = Math.round(e * 100) / 100.0;
      return e;
    } else if (a >= 65) {
      double e = x * 0.8;
      e = Math.round(e * 100) / 100.0;
      return e;
    } else {
      return x;
    }
  }
  //# ende
}
