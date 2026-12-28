public class Puffer {
  private int[] plaetze = new int[2];
  private int anzahl = 0;
  private int lesen = 0;
  private int schreiben = 0;

  public synchronized void ablegen(int ware) throws InterruptedException {
    while (anzahl == plaetze.length) {
      wait();
    }
    plaetze[schreiben] = ware;
    schreiben = (schreiben + 1) % plaetze.length;
    anzahl++;
    notifyAll();
  }

  public synchronized int holen() throws InterruptedException {
    while (anzahl == 0) {
      wait();
    }
    int ware = plaetze[lesen];
    lesen = (lesen + 1) % plaetze.length;
    anzahl--;
    notifyAll();
    return ware;
  }
}
