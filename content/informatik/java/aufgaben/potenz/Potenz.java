public class Potenz {
  public static int aufrufe = 0;

  public static long hoch(long x, int n) {
    aufrufe++;
    if (n == 0) {
      return 1;
    }
    long halb = hoch(x, n / 2);
    if (n % 2 == 0) {
      return halb * halb;
    }
    return x * halb * halb;
  }
}
