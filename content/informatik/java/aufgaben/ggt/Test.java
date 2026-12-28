public class Test {
  public static void main(String[] args) {
    Pruefer.test("ggt(48, 18)", 6, () -> Rechner.ggt(48, 18));
    Pruefer.test("ggt(17, 5)", 1, () -> Rechner.ggt(17, 5));
    Pruefer.test("ggt(12, 0)", 12, () -> Rechner.ggt(12, 0));
    Pruefer.test("ggt(18, 48), kleinere Zahl zuerst", 6, () -> Rechner.ggt(18, 48));
    Pruefer.test("quersumme(4711)", 13, () -> Rechner.quersumme(4711));
    Pruefer.test("quersumme(7)", 7, () -> Rechner.quersumme(7));
    Pruefer.ende();
  }
}
