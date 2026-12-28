import java.util.Arrays;

public class Test {
  static String sortiert(int... f) {
    Bubblesort.sortieren(f);
    return Arrays.toString(f);
  }
  public static void main(String[] args) {
    Pruefer.test("5 2 8 1", "[1, 2, 5, 8]", () -> sortiert(5, 2, 8, 1));
    Pruefer.test("Doppelte Zahlen", "[1, 3, 3, 7]", () -> sortiert(3, 7, 3, 1));
    Pruefer.test("Leeres Feld", "[]", () -> sortiert());
    Pruefer.test("Vergleiche im schlechtesten Fall (4 Zahlen absteigend)", 6, () -> Bubblesort.sortieren(new int[]{4, 3, 2, 1}));
    Pruefer.test("Vergleiche, wenn schon sortiert ist (5 Zahlen)", 4, () -> Bubblesort.sortieren(new int[]{1, 2, 3, 4, 5}));
    Pruefer.ende();
  }
}
