public class Test {
  static int zaehle(int n) {
    Potenz.aufrufe = 0;
    Potenz.hoch(1, n);
    return Potenz.aufrufe;
  }

  public static void main(String[] args) {
    Pruefer.test("2 hoch 10", 1024L, () -> Potenz.hoch(2, 10));
    Pruefer.test("3 hoch 5", 243L, () -> Potenz.hoch(3, 5));
    Pruefer.test("7 hoch 0", 1L, () -> Potenz.hoch(7, 0));
    Pruefer.test("Höchstens 11 Aufrufe für n = 1000", true, () -> zaehle(1000) <= 11);
    Pruefer.ende();
  }
}
