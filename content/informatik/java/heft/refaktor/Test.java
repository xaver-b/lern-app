public class Test {
  public static void main(String[] args) {
    Vorher v = new Vorher(); Nachher n = new Nachher();
    Pruefer.test("Verhalten bleibt gleich", true, () -> {
      for (int a = 0; a < 100; a++) for (double x : new double[]{9.99, 12, 7.45}) if (v.p(x, a) != n.preisBerechnen(x, a)) return false;
      return true;
    });
    //# test
    Nachher rechner = new Nachher();
    Pruefer.test("Kind mit 13 zahlt die Hälfte", 5.0, () -> rechner.preisBerechnen(10, 13));
    Pruefer.test("Mit 14 voller Preis", 10.0, () -> rechner.preisBerechnen(10, 14));
    Pruefer.test("Mit 65 ermäßigt", 8.0, () -> rechner.preisBerechnen(10, 65));
    //# ende
    Pruefer.ende();
  }
}
