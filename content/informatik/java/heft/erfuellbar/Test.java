public class Test {
  public static void main(String[] args) {
    Pruefer.test("erfüllbar", true, Sat::erfuellbar);
    Pruefer.test("genau a falsch, b wahr", "false true", () -> { String s = ""; for (boolean a : new boolean[]{false, true}) for (boolean b : new boolean[]{false, true}) if (Sat.formel(a, b)) s += a + " " + b; return s; });
    Pruefer.ende();
  }
}
