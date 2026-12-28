public class Konto {
  private int stand = 0;

  public synchronized void einzahlen(int betrag) {
    int alt = stand;
    kurzWarten(); // hier darf der Scheduler wechseln
    stand = alt + betrag;
  }

  public synchronized boolean abheben(int betrag) {
    if (stand < betrag) {
      return false;
    }
    kurzWarten();
    stand = stand - betrag;
    return true;
  }

  public synchronized int standGeben() {
    return stand;
  }

  private void kurzWarten() {
    try {
      Thread.sleep(1);
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }
}
