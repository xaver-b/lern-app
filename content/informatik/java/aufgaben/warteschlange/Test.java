public class Test {
  static String leeren(Warteschlange w) {
    String s = "";
    for (int i = 0; i < 9; i++) {
      Patient p = w.entfernen();
      if (p == null) return s.trim();
      s += p.nameGeben() + " ";
    }
    return "wird nicht leer";
  }
  static Warteschlange neu(String... namen) {
    Warteschlange w = new Warteschlange();
    for (String n : namen) w.einfuegen(new Patient(n));
    return w;
  }
  public static void main(String[] args) {
    Pruefer.test("Leere Warteschlange hat Länge 0", 0, () -> neu().laengeGeben());
    Pruefer.test("Entfernen aus leerer Warteschlange", null, () -> neu().entfernen());
    Pruefer.test("Länge nach drei Einfügungen", 3, () -> neu("Anna", "Ben", "Cem").laengeGeben());
    Pruefer.test("Reihenfolge FIFO", "Anna Ben Cem", () -> leeren(neu("Anna", "Ben", "Cem")));
    Pruefer.ende();
  }
}
