public class Test {
  public static void main(String[] args) {
    Pruefer.test("Hinzufügen, doppelt, leer", "true false false 1", () -> {
      Geraeteliste l = new Geraeteliste();
      return l.hinzufuegen("Beamer") + " " + l.hinzufuegen("Beamer") + " " + l.hinzufuegen("  ") + " " + l.anzahlGeben();
    });
    // Das Fenster selbst wird nur kompiliert, denn hier gibt es keinen Bildschirm.
    Pruefer.ende();
  }
}
