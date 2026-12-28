public class Test {
  public static void main(String[] args) {
    Pruefer.test("Die siebte Person wartet", "true false", () -> {
      try {
        Aufzug a = new Aufzug();
        for (int i = 0; i < 6; i++) a.einsteigen();
        Thread t = new Thread(() -> { try { a.einsteigen(); } catch (InterruptedException e) { return; } });
        t.setDaemon(true); t.start(); t.join(100);
        boolean wartet = t.isAlive();
        a.aussteigen(); t.join(1000);
        return wartet + " " + t.isAlive();
      } catch (InterruptedException e) { return "?"; }
    });
    Pruefer.ende();
  }
}
