public class Test {
  static int z(boolean b) {
    return b ? 1 : 0;
  }
  public static void main(String[] args) {
    Pruefer.test("nicht(false)", true, () -> Addierer.nicht(false));
    Pruefer.test("und(true, false)", false, () -> Addierer.und(true, false));
    Pruefer.test("oder(false, true)", true, () -> Addierer.oder(false, true));
    Pruefer.test("xoder(true, true)", false, () -> Addierer.xoder(true, true));
    for (int i = 0; i < 8; i++) {
      boolean a = (i & 4) > 0, b = (i & 2) > 0, c = (i & 1) > 0;
      Pruefer.test(z(a) + " + " + z(b) + " + " + z(c), z(a) + z(b) + z(c),
          () -> 2 * z(Addierer.uebertragAus(a, b, c)) + z(Addierer.summe(a, b, c)));
    }
    Pruefer.ende();
  }
}
