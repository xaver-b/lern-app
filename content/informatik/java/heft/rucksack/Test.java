public class Test {
  public static void main(String[] args) {
    Pruefer.test("Beispiel im Heft", 39, () -> new Rucksack(new int[]{6, 5, 5}, new int[]{30, 20, 19}).besterWert(0, 10));
    Pruefer.test("Beispiel Aufgabe", 41, () -> new Rucksack(new int[]{4, 3, 3, 5}, new int[]{24, 15, 14, 26}).besterWert(0, 8));
    Pruefer.ende();
  }
}
