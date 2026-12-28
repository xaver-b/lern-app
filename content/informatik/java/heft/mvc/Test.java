public class Test {
  public static void main(String[] args) {
    StringBuilder s = new StringBuilder();
    Zaehler z = new Zaehler();
    Beobachter a = n -> s.append("a").append(n), b = n -> s.append("b").append(n);
    z.anmelden(a); z.anmelden(b); z.erhoehen(); z.abmelden(a); z.erhoehen();
    Pruefer.test("Benachrichtigung", "a1b1b2", s::toString);
    Pruefer.ende();
  }
}
