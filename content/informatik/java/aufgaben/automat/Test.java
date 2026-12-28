public class Test {
  public static void main(String[] args) {
    // Binärzahlen, die durch 3 teilbar sind: Zustand = Rest
    Automat drei = new Automat("01", new int[][]{{0, 1}, {2, 0}, {1, 2}}, new boolean[]{true, false, false});
    Pruefer.test("110 (sechs) ist durch 3 teilbar", true, () -> drei.akzeptiert("110"));
    Pruefer.test("111 (sieben) nicht", false, () -> drei.akzeptiert("111"));
    Pruefer.test("Fremdes Zeichen", false, () -> drei.akzeptiert("1a0"));
    Pruefer.test("Leeres Wort", true, () -> drei.akzeptiert(""));
    Pruefer.test("Wörter der Länge 0", 1, () -> drei.anzahlWoerter(0));
    Pruefer.test("Wörter der Länge 4 (0, 3, 6, 9, 12, 15)", 6, () -> drei.anzahlWoerter(4));
    Pruefer.ende();
  }
}
