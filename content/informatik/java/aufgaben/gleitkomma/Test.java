public class Test {
  static void t(String wort, boolean erwartet) {
    Pruefer.test("\"" + wort + "\"", erwartet, () -> new Pruefautomat().pruefen(wort));
  }
  public static void main(String[] args) {
    t("3,14", true);
    t("-12,5", true);
    t("7", false);
    t("7,", false);
    t(",5", false);
    t("--1,0", false);
    t("1,2,3", false);
    t("", false);
    Pruefer.ende();
  }
}
