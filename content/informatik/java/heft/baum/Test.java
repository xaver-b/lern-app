public class Test {
  static Baum baum(String... w) { Baum b = new Baum(); for (String x : w) b.einfuegen(new Wort(x)); return b; }
  static String aus(Runnable r) {
    java.io.PrintStream alt = System.out; java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream();
    System.setOut(new java.io.PrintStream(o)); r.run(); System.setOut(alt); return o.toString().trim().replaceAll("\\s+", " ");
  }
  public static void main(String[] args) {
    Baum b = baum("M", "F", "T", "B", "H", "P", "W");
    Pruefer.test("pre", "M F B H T P W", () -> aus(b::preorderAusgeben));
    Pruefer.test("in", "B F H M P T W", () -> aus(b::inorderAusgeben));
    Pruefer.test("post", "B H F P W T M", () -> aus(b::postorderAusgeben));
    Pruefer.test("Höhe", 2, b::hoeheGeben);
    Pruefer.test("Höhe entartet", 3, () -> baum("A", "B", "C", "D").hoeheGeben());
    Pruefer.test("doppelt", 7, () -> { b.einfuegen(new Wort("H")); return b.anzahlGeben(); });
    Pruefer.test("suchen", true, () -> b.suchen("P").infoGeben().equals("P") && b.suchen("X") == null);
    Pruefer.ende();
  }
}
