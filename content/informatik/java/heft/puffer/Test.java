public class Test {
  public static void main(String[] args) {
    Pruefer.test("Alle Waren kommen an", 55, () -> {
      Puffer p = new Puffer();
      new Erzeuger(p).start();
      int summe = 0;
      try { for (int i = 0; i < 10; i++) summe += p.holen(); } catch (InterruptedException e) { return -1; }
      return summe;
    });
    Pruefer.ende();
  }
}
