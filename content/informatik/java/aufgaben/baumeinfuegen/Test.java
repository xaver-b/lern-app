public class Test {
  static Baum baum(int... zahlen) {
    Baum b = new Baum();
    for (int z : zahlen) b.einfuegen(z);
    return b;
  }
  public static void main(String[] args) {
    Pruefer.test("Sortierte Ausgabe", "2 5 8 9 14 ", () -> baum(8, 5, 14, 2, 9).sortiert());
    Pruefer.test("Doppelte Zahl wird ignoriert", "3 7 ", () -> baum(7, 3, 7).sortiert());
    Pruefer.test("14 ist enthalten", true, () -> baum(8, 5, 14).enthaelt(14));
    Pruefer.test("6 ist nicht enthalten", false, () -> baum(8, 5, 14).enthaelt(6));
    Pruefer.test("Leerer Baum", false, () -> baum().enthaelt(1));
    Pruefer.ende();
  }
}
