public class Test {
  static Turingmaschine plusEins() {
    return new Turingmaschine(new Regel[]{
        new Regel("start", '0', '0', 1, "start"),
        new Regel("start", '1', '1', 1, "start"),
        new Regel("start", '#', '#', -1, "plus"),
        new Regel("plus", '1', '0', -1, "plus"),
        new Regel("plus", '0', '1', 0, "ende"),
        new Regel("plus", '#', '1', 0, "ende")});
  }
  static String rechne(String wort) {
    Turingmaschine t = plusEins();
    return t.ausfuehren(wort) + " " + t.bandGeben();
  }
  public static void main(String[] args) {
    Pruefer.test("1011 plus 1", "true 1100", () -> rechne("1011"));
    Pruefer.test("111 plus 1", "true 1000", () -> rechne("111"));
    Pruefer.test("100 plus 1", "true 101", () -> rechne("100"));
    Pruefer.test("Unbekanntes Zeichen: keine Regel", false, () -> plusEins().ausfuehren("1x1"));
    Pruefer.ende();
  }
}
