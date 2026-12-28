public class Test {
  /** Merkt sich, ob dieser Teilbaum gefragt wurde. */
  static class Spion extends Baumelement {
    boolean besucht = false;
    public int blaetter() { return 0; }
    public int hoehe() { return -1; }
    public int anzahlZwischen(int von, int bis) { besucht = true; return 0; }
  }
  public static void main(String[] args) {
    Baumelement a = new Abschluss();
    Knoten blatt = new Knoten(a, 5, a);
    // Baum: 20 mit links 10(5, 15) und rechts 30(-, 40)
    Knoten baum = new Knoten(new Knoten(new Knoten(a, 5, a), 10, new Knoten(a, 15, a)), 20, new Knoten(a, 30, new Knoten(a, 40, a)));
    Pruefer.test("Ein einzelner Knoten ist ein Blatt", 1, () -> blatt.blaetter());
    Pruefer.test("Baum mit 3 Blättern", 3, () -> baum.blaetter());
    Pruefer.test("Höhe eines einzelnen Knotens", 0, () -> blatt.hoehe());
    Pruefer.test("Höhe des Baums", 2, () -> baum.hoehe());
    Pruefer.test("Zahlen von 10 bis 30", 4, () -> baum.anzahlZwischen(10, 30));
    Pruefer.test("Zahlen von 41 bis 99", 0, () -> baum.anzahlZwischen(41, 99));
    Pruefer.test("Linker Teilbaum wird übersprungen, wenn alles zu klein ist", false, () -> {
      Spion s = new Spion();
      new Knoten(s, 20, a).anzahlZwischen(25, 30);
      return s.besucht;
    });
    Pruefer.test("Rechter Teilbaum wird übersprungen, wenn alles zu groß ist", false, () -> {
      Spion s = new Spion();
      new Knoten(a, 20, s).anzahlZwischen(5, 15);
      return s.besucht;
    });
    Pruefer.ende();
  }
}
