public class Test {
  public static void main(String[] args) {
    Archiv a = new Archiv();
    int[][] f = {{50, 1200}, {20, 900}, {70, 1500}, {10, 1100}, {60, 800}};
    for (int[] x : f) a.einfuegen(new Fund(x[0], x[1]));
    Pruefer.test("vor 1150", 3, () -> a.anzahlVor(1150));
    Pruefer.test("vor 500", 0, () -> a.anzahlVor(500));
    Pruefer.ende();
  }
}
