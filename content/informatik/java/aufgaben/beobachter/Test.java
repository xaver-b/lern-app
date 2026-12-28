public class Test {
  public static void main(String[] args) {
    Pruefer.test("Zwei Anzeigen bekommen den neuen Wert", "21.5 Grad, 21.5 Grad", () -> {
      Thermometer t = new Thermometer();
      Anzeige a = new Anzeige(), b = new Anzeige();
      t.anmelden(a);
      t.anmelden(b);
      t.temperaturSetzen(21.5);
      return a.textGeben() + ", " + b.textGeben();
    });
    Pruefer.test("Abgemeldete Anzeige bleibt stehen", "21.5 Grad", () -> {
      Thermometer t = new Thermometer();
      Anzeige a = new Anzeige();
      t.anmelden(a);
      t.temperaturSetzen(21.5);
      t.abmelden(a);
      t.temperaturSetzen(5.0);
      return a.textGeben();
    });
    Pruefer.test("Gleicher Wert löst nichts aus", 1, () -> {
      Thermometer t = new Thermometer();
      int[] zahl = {0};
      t.anmelden(x -> zahl[0]++);
      t.temperaturSetzen(18.0);
      t.temperaturSetzen(18.0);
      return zahl[0];
    });
    Pruefer.ende();
  }
}
