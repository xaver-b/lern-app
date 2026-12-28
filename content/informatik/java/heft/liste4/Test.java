public class Test {
  static String text(Liste l) {
    // Liest die Liste durch Entfernen aus.
    String s = "";
    for (Datenelement d = l.vorneEntfernen(); d != null; d = l.vorneEntfernen()) s += d.infoGeben() + " ";
    return s.trim();
  }
  static Liste liste(boolean sortiert, String... namen) {
    Liste l = new Liste();
    for (String n : namen) if (sortiert) l.sortiertEinfuegen(new Patient(n)); else l.hintenEinfuegen(new Patient(n));
    return l;
  }
  public static void main(String[] args) {
    Pruefer.test("hinten", "Cem Anna Ben", () -> text(liste(false, "Cem", "Anna", "Ben")));
    Pruefer.test("sortiert", "Anna Ben Cem Dora", () -> text(liste(true, "Cem", "Anna", "Dora", "Ben")));
    Pruefer.test("Länge", 3, () -> liste(false, "A", "B", "C").laengeGeben());
    Pruefer.test("leer", 0, () -> new Liste().laengeGeben());
    Pruefer.test("suchen", "B", () -> liste(false, "A", "B").suchen("B").infoGeben());
    Pruefer.test("nicht gefunden", null, () -> liste(false, "A", "B").suchen("Z"));
    for (String x : new String[]{"A", "B", "C", "Z"}) {
      Liste l = liste(false, "A", "B", "C"); l.entfernen(x);
      Pruefer.test("entfernen " + x, "A B C".replace(x, "").trim().replace("  ", " "), () -> text(l));
    }
    Stapel s = new Stapel(); Warteschlange w = new Warteschlange();
    for (String n : new String[]{"1", "2", "3"}) { s.ablegen(new Patient(n)); w.einfuegen(new Patient(n)); }
    Pruefer.test("LIFO", "3", () -> s.abheben().infoGeben());
    Pruefer.test("FIFO", "1", () -> w.entfernen().infoGeben());
    Pruefer.ende();
  }
}
