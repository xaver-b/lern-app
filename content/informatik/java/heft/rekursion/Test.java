public class Test {
  public static void main(String[] args) {
    Pruefer.test("5!", 120, () -> Rekursion.fakultaet(5));
    Pruefer.test("5! iterativ", 120, () -> Rekursion.fakultaetIterativ(5));
    Pruefer.test("ggt(48,18)", 6, () -> Rekursion.ggt(48, 18));
    Pruefer.test("fib(6)", 8, () -> Rekursion.fib(6));
    Pruefer.test("Quadrate 40", 7, () -> Rekursion.quadrate(0, 0, 40));
    Pruefer.test("Fläche", 2800.0, () -> Rekursion.flaeche(40));
    Rekursion.hanoi(3, 'A', 'B', 'C');
    boolean[][] m = new boolean[5][5];
    int[][] k = {{0, 1}, {1, 2}, {0, 3}};
    for (int[] e : k) { m[e[0]][e[1]] = true; m[e[1]][e[0]] = true; }
    Graph g = new Graph(new String[]{"A", "B", "C", "D", "E"}, m);
    g.tiefensucheStarten(0);
    Pruefer.test("erreichbar", 4, () -> g.erreichbareZaehlen(0));
    Pruefer.ende();
  }
}
