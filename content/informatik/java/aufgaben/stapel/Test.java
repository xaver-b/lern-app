public class Test {
  public static void main(String[] args) {
    Pruefer.test("Zuletzt abgelegt, zuerst abgehoben", "ba", () -> {
      Stapel s = new Stapel();
      s.ablegen('a');
      s.ablegen('b');
      return "" + s.abheben() + s.abheben();
    });
    Pruefer.test("Nach dem Abheben leer", true, () -> {
      Stapel s = new Stapel();
      s.ablegen('a');
      s.abheben();
      return s.istLeer();
    });
    Pruefer.test("(a[b]{c})", true, () -> Stapel.klammernOk("(a[b]{c})"));
    Pruefer.test("(] passt nicht zusammen", false, () -> Stapel.klammernOk("(]"));
    Pruefer.test("(() nicht geschlossen", false, () -> Stapel.klammernOk("(()"));
    Pruefer.test("()) zu oft geschlossen", false, () -> Stapel.klammernOk("())"));
    Pruefer.test("([)] falsch verschachtelt", false, () -> Stapel.klammernOk("([)]"));
    Pruefer.test(")( falsche Reihenfolge", false, () -> Stapel.klammernOk(")("));
    Pruefer.ende();
  }
}
