public class Test {
  static Inventar beispiel() {
    Inventar i = new Inventar();
    i.hinzufuegen(new Geraet("Beamer", "101", 480.5));
    i.hinzufuegen(new Geraet("Laptop", "202", 900));
    i.hinzufuegen(new Geraet("Audiobox", "101", 120));
    return i;
  }
  public static void main(String[] args) {
    Pruefer.test("Gesamtwert", true, () -> beispiel().gesamtwert() == 1500.5);
    Pruefer.test("Leeres Inventar hat Wert 0", true, () -> new Inventar().gesamtwert() == 0);
    Pruefer.test("Raum 101, alphabetisch", "[Audiobox, Beamer]", () -> beispiel().imRaum("101").toString());
    Pruefer.test("Raum ohne Geräte", "[]", () -> beispiel().imRaum("999").toString());
    Pruefer.test("Wertvollstes Gerät", "Laptop", () -> beispiel().wertvollstes().nameGeben());
    Pruefer.test("Wertvollstes im leeren Inventar", null, () -> new Inventar().wertvollstes());
    Pruefer.ende();
  }
}
