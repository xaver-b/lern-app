public class Test {
  public static void main(String[] args) {
    Pruefer.test("alle Wörter bis Länge 6", true, () -> {
      EndetAufAb a = new EndetAufAb();
      for (int l = 0; l <= 6; l++) for (int x = 0; x < 1 << l; x++) {
        String w = "";
        for (int i = 0; i < l; i++) w += (x >> i & 1) == 1 ? 'a' : 'b';
        if (a.pruefen(w) != w.endsWith("ab")) return false;
      }
      return !a.pruefen("cab");
    });
    Pruefer.ende();
  }
}
