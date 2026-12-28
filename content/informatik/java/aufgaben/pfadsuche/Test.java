public class Test {
  public static void main(String[] args) {
    // Einbahnstraßen: 0 -> 1 -> 2 -> 0, 2 -> 3, 4 -> 3
    boolean[][] m = new boolean[5][5];
    m[0][1] = true; m[1][2] = true; m[2][0] = true; m[2][3] = true; m[4][3] = true;
    Netz n = new Netz(m);
    Pruefer.test("0 nach 3 erreichbar", true, () -> n.istErreichbar(0, 3));
    Pruefer.test("1 nach 0 erreichbar", true, () -> n.istErreichbar(1, 0));
    Pruefer.test("3 nach 0 nicht erreichbar", false, () -> n.istErreichbar(3, 0));
    Pruefer.test("0 nach 4 nicht erreichbar", false, () -> n.istErreichbar(0, 4));
    Pruefer.test("4 nach 4 erreichbar", true, () -> n.istErreichbar(4, 4));
    Pruefer.ende();
  }
}
