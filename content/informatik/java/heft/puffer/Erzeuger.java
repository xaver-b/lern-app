//# thread
public class Erzeuger extends Thread {
  private Puffer puffer;

  public Erzeuger(Puffer puffer) {
    this.puffer = puffer;
  }

  @Override
  public void run() {
    try {
      for (int ware = 1; ware <= 10; ware++) {
        puffer.ablegen(ware);
      }
    } catch (InterruptedException e) {
      System.out.println("Erzeuger wurde unterbrochen");
    }
  }
}
//# ende
