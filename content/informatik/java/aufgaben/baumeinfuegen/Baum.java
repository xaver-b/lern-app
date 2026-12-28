public class Baum {
  private Baumelement wurzel = new Abschluss();

  public void einfuegen(int zahl) {
    wurzel = wurzel.einfuegen(zahl);
  }

  public boolean enthaelt(int zahl) {
    return wurzel.enthaelt(zahl);
  }

  /** Alle Zahlen aufsteigend, jeweils mit einem Leerzeichen dahinter. */
  public String sortiert() {
    return wurzel.sortiert();
  }
}
