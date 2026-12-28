public class Knoten extends Baumelement {
  private int inhalt;
  private Baumelement links;
  private Baumelement rechts;

  public Knoten(Baumelement links, int inhalt, Baumelement rechts) {
    this.links = links;
    this.inhalt = inhalt;
    this.rechts = rechts;
  }

  public int blaetter() {
    int summe = links.blaetter() + rechts.blaetter();
    if (summe == 0) {
      return 1;
    }
    return summe;
  }

  public int hoehe() {
    return 1 + Math.max(links.hoehe(), rechts.hoehe());
  }

  public int anzahlZwischen(int von, int bis) {
    int anzahl = 0;
    if (inhalt >= von && inhalt <= bis) {
      anzahl = 1;
    }
    if (inhalt > von) {
      anzahl = anzahl + links.anzahlZwischen(von, bis);
    }
    if (inhalt < bis) {
      anzahl = anzahl + rechts.anzahlZwischen(von, bis);
    }
    return anzahl;
  }
}
