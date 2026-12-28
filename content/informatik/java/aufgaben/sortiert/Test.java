public class Test {
  static String text(Liste l) {
    String s = "";
    for (Datenelement d = l.vorneEntfernen(); d != null; d = l.vorneEntfernen()) {
      s += d.infoGeben() + " ";
    }
    return s.trim();
  }
  static Liste liste(String... namen) {
    Liste l = new Liste();
    for (String n : namen) l.sortiertEinfuegen(new Patient(n));
    return l;
  }
  static String ohne(String name) {
    Liste l = new Liste();
    for (String n : new String[]{"Anna", "Ben", "Cem"}) l.hintenEinfuegen(new Patient(n));
    l.entfernen(name);
    return text(l);
  }
  public static void main(String[] args) {
    Pruefer.test("Sortiert einfügen", "Anna Ben Cem Dora", () -> text(liste("Cem", "Anna", "Dora", "Ben")));
    Pruefer.test("Ganz vorne einfügen", "Anna Ben", () -> text(liste("Ben", "Anna")));
    Pruefer.test("Erstes Element entfernen", "Ben Cem", () -> ohne("Anna"));
    Pruefer.test("Mittleres Element entfernen", "Anna Cem", () -> ohne("Ben"));
    Pruefer.test("Letztes Element entfernen", "Anna Ben", () -> ohne("Cem"));
    Pruefer.test("Unbekannter Name ändert nichts", "Anna Ben Cem", () -> ohne("Zoe"));
    Pruefer.ende();
  }
}
