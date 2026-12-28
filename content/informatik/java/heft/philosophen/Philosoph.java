//# philosoph
public class Philosoph extends Thread {
  private int nummer;
  private Object linkeGabel;
  private Object rechteGabel;

  public Philosoph(int nummer, Object linkeGabel, Object rechteGabel) {
    this.nummer = nummer;
    this.linkeGabel = linkeGabel;
    this.rechteGabel = rechteGabel;
  }

  @Override
  public void run() {
    Object erste = linkeGabel;
    Object zweite = rechteGabel;
    if (nummer == 4) { // ein Philosoph greift anders herum
      erste = rechteGabel;
      zweite = linkeGabel;
    }
    synchronized (erste) {
      synchronized (zweite) {
        System.out.println("Philosoph " + nummer + " isst");
      }
    }
  }
}
//# ende
