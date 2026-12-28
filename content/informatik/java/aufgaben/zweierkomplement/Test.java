public class Test {
  public static void main(String[] args) {
    Pruefer.test("wert(\"0110\")", 6, () -> Komplement.wert("0110"));
    Pruefer.test("wert(\"1101\")", -3, () -> Komplement.wert("1101"));
    Pruefer.test("wert(\"10000000\")", -128, () -> Komplement.wert("10000000"));
    Pruefer.test("bits(6, 4)", "0110", () -> Komplement.bits(6, 4));
    Pruefer.test("bits(-3, 4)", "1101", () -> Komplement.bits(-3, 4));
    Pruefer.test("bits(-1, 8)", "11111111", () -> Komplement.bits(-1, 8));
    Pruefer.ende();
  }
}
