import java.util.Arrays;

public class Test {
  public static void main(String[] args) {
    Pruefer.test("mischen [2, 5] und [1, 8]", "[1, 2, 5, 8]", () -> Arrays.toString(Mergesort.mischen(new int[]{2, 5}, new int[]{1, 8})));
    Pruefer.test("mischen [1, 2, 3] und [9]", "[1, 2, 3, 9]", () -> Arrays.toString(Mergesort.mischen(new int[]{1, 2, 3}, new int[]{9})));
    Pruefer.test("mischen mit leerem Feld", "[4]", () -> Arrays.toString(Mergesort.mischen(new int[]{}, new int[]{4})));
    Pruefer.test("sortieren", "[1, 2, 3, 4, 5, 6, 7, 8]", () -> Arrays.toString(Mergesort.sortieren(new int[]{7, 3, 6, 2, 8, 1, 5, 4})));
    Pruefer.test("ungerade Länge, doppelte Zahl", "[0, 4, 4, 9, 9]", () -> Arrays.toString(Mergesort.sortieren(new int[]{9, 4, 0, 9, 4})));
    Pruefer.ende();
  }
}
