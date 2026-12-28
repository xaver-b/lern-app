public class Rechner {
  public static int ggt(int a, int b) {
    if (b == 0) {
      return a;
    }
    return ggt(b, a % b);
  }

  public static int quersumme(int n) {
    if (n < 10) {
      return n;
    }
    return n % 10 + quersumme(n / 10);
  }
}
