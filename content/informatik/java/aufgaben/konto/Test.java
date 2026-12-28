public class Test {
  static void warte(Thread... threads) {
    for (Thread t : threads) t.start();
    for (Thread t : threads) {
      try {
        t.join();
      } catch (InterruptedException e) {
        return;
      }
    }
  }
  public static void main(String[] args) {
    Pruefer.test("Ein Thread zahlt zweimal 10 ein", 20, () -> {
      Konto k = new Konto();
      warte(new Thread(() -> { k.einzahlen(10); k.einzahlen(10); }));
      return k.standGeben();
    });
    Pruefer.test("Zwei Threads zahlen je 20-mal 5 ein", 200, () -> {
      Konto k = new Konto();
      Runnable r = () -> { for (int i = 0; i < 20; i++) k.einzahlen(5); };
      warte(new Thread(r), new Thread(r));
      return k.standGeben();
    });
    Pruefer.test("Zwei Threads wollen die letzten 100 abheben", 0, () -> {
      Konto k = new Konto();
      k.einzahlen(100);
      warte(new Thread(() -> k.abheben(100)), new Thread(() -> k.abheben(100)));
      return k.standGeben();
    });
    Pruefer.ende();
  }
}
