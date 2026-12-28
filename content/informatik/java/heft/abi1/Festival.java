public class Festival {
  static class Einlass {
    private Listenelement anfang = new Abschluss();
    //# einlass
    // Klasse Einlass
    public void einfuegen(Gruppe neu) {
      anfang = anfang.einfuegen(neu);
    }

    public int personenGeben() {
      return anfang.personenGeben();
    }
    //# ende
  }

  abstract static class Listenelement {
    //# element
    // Klasse Listenelement
    public abstract Listenelement einfuegen(Gruppe neu);
    public abstract int personenGeben();
    //# ende
  }

  static class Knoten extends Listenelement {
    private Gruppe inhalt;
    private Listenelement naechster;
    Knoten(Gruppe g, Listenelement n) { inhalt = g; naechster = n; }
    //# knoten
    // Klasse Knoten
    public Listenelement einfuegen(Gruppe neu) {
      naechster = naechster.einfuegen(neu);
      return this;
    }

    public int personenGeben() {
      return inhalt.anzahlGeben() + naechster.personenGeben();
    }
    //# ende
  }

  static class Abschluss extends Listenelement {
    //# abschluss
    // Klasse Abschluss
    public Listenelement einfuegen(Gruppe neu) {
      return new Knoten(neu, this);
    }

    public int personenGeben() {
      return 0;
    }
    //# ende
  }

  record Gruppe(String name, int anzahl) { int anzahlGeben() { return anzahl; } }

  // Baum mit Bands
  abstract static class Baumelement {
    abstract int anzahlZwischen(int von, int bis);
    abstract Baumelement einfuegen(Band b);
    abstract String pre();
  }

  static class BKnoten extends Baumelement {
    private Band inhalt;
    private Baumelement links = new BAbschluss(), rechts = new BAbschluss();
    BKnoten(Band b) { inhalt = b; }
    Baumelement einfuegen(Band b) { if (b.nummer < inhalt.nummer) links = links.einfuegen(b); else rechts = rechts.einfuegen(b); return this; }
    String pre() { return inhalt.nummer + " " + links.pre() + rechts.pre(); }
    //# bknoten
    // Klasse Knoten
    public int anzahlZwischen(int von, int bis) {
      int nummer = inhalt.nummerGeben();
      int anzahl = 0;
      if (nummer >= von && nummer <= bis) {
        anzahl = 1;
      }
      if (nummer > von) {
        anzahl = anzahl + links.anzahlZwischen(von, bis);
      }
      if (nummer < bis) {
        anzahl = anzahl + rechts.anzahlZwischen(von, bis);
      }
      return anzahl;
    }
    //# ende
  }

  static class BAbschluss extends Baumelement {
    Baumelement einfuegen(Band b) { return new BKnoten(b); }
    String pre() { return ""; }
    //# babschluss
    // Klasse Abschluss
    public int anzahlZwischen(int von, int bis) {
      return 0;
    }
    //# ende
  }

  record Band(int nummer) { int nummerGeben() { return nummer; } }

  static class Gelaende {
    //# graph
    private boolean[][] weg; // weg[i][j] ist true, wenn i und j verbunden sind
    private boolean[] besucht;

    public int erreichbareOrte(int start) {
      besucht = new boolean[weg.length];
      return besuchen(start);
    }

    private int besuchen(int ort) {
      besucht[ort] = true;
      int anzahl = 1;
      for (int i = 0; i < weg.length; i++) {
        if (weg[ort][i] && !besucht[i]) {
          anzahl = anzahl + besuchen(i);
        }
      }
      return anzahl;
    }
    //# ende
    Gelaende(boolean[][] w) { weg = w; }
  }
}
