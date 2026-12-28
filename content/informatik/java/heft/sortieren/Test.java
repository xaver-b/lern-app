import java.util.Arrays;
public class Test {
  public static void main(String[] args) {
    Pruefer.test("Beide Verfahren und Suche", true, () -> {
      for (int n = 0; n < 60; n++) {
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = (int) (Math.random() * 50);
        int[] s = a.clone(); Arrays.sort(s);
        if (!Arrays.equals(Sortierer.mergesort(a), s)) return false;
        Sortierer.bubblesort(a);
        if (!Arrays.equals(a, s)) return false;
        for (int x = -1; x <= 50; x++) { int p = Sortierer.binaereSuche(s, x); final int g = x; boolean da = Arrays.stream(s).anyMatch(q -> q == g); if (da != (p >= 0) || (da && s[p] != x)) return false; }
      }
      return true;
    });
    Pruefer.ende();
  }
}
