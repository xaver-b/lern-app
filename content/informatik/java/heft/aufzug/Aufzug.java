//# aufzug
public class Aufzug {
  private int personen = 0;

  public synchronized void einsteigen() throws InterruptedException {
    while (personen == 6) {
      wait();
    }
    personen++;
  }

  public synchronized void aussteigen() {
    personen--;
    notifyAll();
  }
}
//# ende
