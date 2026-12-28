public class Test {
  static int g = 0;
  static int g(int n) { g++; if (n <= 1) return 1; return g(n / 2) + g(n / 2) + 1; }
  public static void main(String[] args) {
    Festival.Einlass e = new Festival.Einlass();
    for (int i : new int[]{4, 2, 5}) e.einfuegen(new Festival.Gruppe("g", i));
    Pruefer.test("Personen", 11, e::personenGeben);
    Pruefer.test("Baum", "40 20 10 30 35 60 50 70 ", () -> { Festival.Baumelement w = new Festival.BAbschluss(); for (int n : new int[]{40, 20, 60, 10, 30, 50, 70, 35}) w = w.einfuegen(new Festival.Band(n)); return w.anzahlZwischen(30, 60) == 5 && w.anzahlZwischen(21, 29) == 0 && w.anzahlZwischen(0, 99) == 8 && w.anzahlZwischen(35, 35) == 1 ? w.pre() : "?"; });
    // Orte A..G: AB AC BD CD CE FG
    boolean[][] w = new boolean[7][7];
    for (String s : "AB AC BD CD CE FG".split(" ")) { int a = s.charAt(0) - 'A', b = s.charAt(1) - 'A'; w[a][b] = w[b][a] = true; }
    Pruefer.test("Gelände", "5 2", () -> new Festival.Gelaende(w).erreichbareOrte(0) + " " + new Festival.Gelaende(w).erreichbareOrte(5));
    Pruefer.test("Bestellcode", true, () -> { Bestellcode b = new Bestellcode(); for (String s : "L1 L21 L2X L1X1 L LX 1 1L L3 L12XX".split(" ")) if (b.pruefen(s) != s.matches("L[12]+X?")) return false; return !b.pruefen(""); });
    Pruefer.test("g(8)", "15 15", () -> { int r = g(8); return r + " " + g; });
    Pruefer.ende();
  }
}
