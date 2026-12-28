public class Test {
  public static void main(String[] args) {
    Druckerliste l = new Druckerliste();
    l.einfuegen(new Auftrag("n1", 10, false)); l.einfuegen(new Auftrag("e1", 1, true));
    l.einfuegen(new Auftrag("n2", 20, false)); l.einfuegen(new Auftrag("e2", 2, true));
    // erwartet: e1 e2 n1 n2
    Pruefer.test("e1", 0, () -> l.seitenVorher("e1"));
    Pruefer.test("e2", 1, () -> l.seitenVorher("e2"));
    Pruefer.test("n1", 3, () -> l.seitenVorher("n1"));
    Pruefer.test("n2", 13, () -> l.seitenVorher("n2"));
    l.seitenAendern("e2", 5); l.seitenAendern("gibt es nicht", 99);
    Pruefer.test("n2 nach Änderung", 16, () -> l.seitenVorher("n2"));
    Pruefer.ende();
  }
}
