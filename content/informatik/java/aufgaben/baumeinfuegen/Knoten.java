public class Knoten extends Baumelement {
  private int inhalt;
  private Baumelement links = new Abschluss();
  private Baumelement rechts = new Abschluss();

  public Knoten(int inhalt) {
    this.inhalt = inhalt;
  }

  public Baumelement einfuegen(int zahl) {
    if (zahl < inhalt) {
      links = links.einfuegen(zahl);
    } else if (zahl > inhalt) {
      rechts = rechts.einfuegen(zahl);
    }
    return this;
  }

  public boolean enthaelt(int zahl) {
    if (zahl == inhalt) {
      return true;
    }
    if (zahl < inhalt) {
      return links.enthaelt(zahl);
    }
    return rechts.enthaelt(zahl);
  }

  public String sortiert() {
    return links.sortiert() + inhalt + " " + rechts.sortiert();
  }
}
