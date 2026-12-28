public class Test {
  public static void main(String[] args) {
    Pruefer.test("Alle fünf werden fertig", 5, () -> {
      Object[] g = new Object[5];
      for (int i = 0; i < 5; i++) g[i] = new Object();
      Philosoph[] p = new Philosoph[5];
      for (int i = 0; i < 5; i++) { p[i] = new Philosoph(i, g[i], g[(i + 1) % 5]); p[i].start(); }
      int fertig = 0;
      try { for (Philosoph q : p) { q.join(2000); if (!q.isAlive()) fertig++; } } catch (InterruptedException e) { return -1; }
      return fertig;
    });
    Pruefer.ende();
  }
}
