public class Test {
  public static void main(String[] args) {
    Warteschlange w = new Warteschlange();
    Pruefer.test("leer", 0, w::laengeGeben);
    Pruefer.test("leer entfernen", null, w::entfernen);
    Patient a = new Patient("Anna"), b = new Patient("Ben"), c = new Patient("Cem");
    w.einfuegen(a); w.einfuegen(b); w.einfuegen(c);
    Pruefer.test("Länge", 3, w::laengeGeben);
    Pruefer.test("suchen", true, () -> w.suchen("Cem") == c && w.suchen("Zoe") == null);
    Pruefer.test("entfernen", true, () -> w.entfernen() == a && w.laengeGeben() == 2);
    Pruefer.ende();
  }
}
