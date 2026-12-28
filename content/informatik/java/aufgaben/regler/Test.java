public class Test {
  static String verlauf(double... werte) {
    Regler r = new Regler(19, 21);
    String s = "";
    for (double w : werte) {
      s = s + (r.messen(w) ? "1" : "0");
    }
    return s;
  }
  public static void main(String[] args) {
    Pruefer.test("20 Grad am Anfang: bleibt aus", "0", () -> verlauf(20));
    Pruefer.test("18 Grad: geht an", "1", () -> verlauf(18));
    Pruefer.test("18, 20, 20.9: bleibt an", "111", () -> verlauf(18, 20, 20.9));
    Pruefer.test("18, 20, 21.5, 20, 19.2, 18.9", "110001", () -> verlauf(18, 20, 21.5, 20, 19.2, 18.9));
    Pruefer.test("Genau auf der Schwelle ändert sich nichts", "011", () -> verlauf(19, 18, 21));
    Pruefer.ende();
  }
}
