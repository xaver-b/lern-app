public class Test {
  /** Ein Erzeuger legt 1 bis n ab, ein Verbraucher holt sie. */
  static String lauf(int n, int pauseErzeuger, int pauseVerbraucher) {
    Puffer p = new Puffer();
    StringBuilder s = new StringBuilder();
    Thread e = new Thread(() -> {
      try {
        for (int i = 1; i <= n; i++) {
          Thread.sleep(pauseErzeuger);
          p.ablegen(i);
        }
      } catch (InterruptedException x) {
        s.append("unterbrochen");
      }
    });
    Thread v = new Thread(() -> {
      try {
        for (int i = 1; i <= n; i++) {
          Thread.sleep(pauseVerbraucher);
          s.append(p.holen()).append(' ');
        }
      } catch (InterruptedException x) {
        s.append("unterbrochen");
      }
    });
    e.setDaemon(true);
    v.setDaemon(true);
    e.start();
    v.start();
    try {
      e.join(3000);
      v.join(3000);
    } catch (InterruptedException x) {
      return "unterbrochen";
    }
    return e.isAlive() || v.isAlive() ? "Ein Thread wartet für immer" : s.toString().trim();
  }
  /** Zwei Verbraucher warten schon, dann kommen nacheinander zwei Waren. */
  static String zweiVerbraucher() {
    Puffer p = new Puffer();
    int[] geholt = new int[2];
    Thread[] v = new Thread[2];
    try {
      for (int i = 0; i < 2; i++) {
        int nr = i;
        v[i] = new Thread(() -> {
          try {
            geholt[nr] = p.holen();
          } catch (InterruptedException x) {
            geholt[nr] = -1;
          }
        });
        v[i].setDaemon(true);
        v[i].start();
      }
      Thread.sleep(40);
      p.ablegen(4);
      Thread.sleep(40);
      p.ablegen(7);
      for (Thread t : v) t.join(2000);
    } catch (InterruptedException x) {
      return "unterbrochen";
    }
    if (v[0].isAlive() || v[1].isAlive()) return "Ein Thread wartet für immer";
    return Math.min(geholt[0], geholt[1]) + " und " + Math.max(geholt[0], geholt[1]);
  }
  public static void main(String[] args) {
    Pruefer.test("Verbraucher ist schneller (Puffer leer)", "1 2 3 4 5", () -> lauf(5, 6, 1));
    Pruefer.test("Erzeuger ist schneller (Puffer voll)", "1 2 3 4 5 6", () -> lauf(6, 1, 6));
    Pruefer.test("Zwei Verbraucher warten (if reicht nicht, while ist nötig)", "4 und 7", () -> zweiVerbraucher());
    Pruefer.ende();
  }
}
