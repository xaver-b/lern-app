public class Archiv {
  private Baumelement wurzel = new Abschluss();

  //# archiv
  // Klasse Archiv
  public int anzahlVor(int jahr) {
    return wurzel.anzahlVor(jahr);
  }
  //# ende

  void einfuegen(Fund f) { wurzel = wurzel.einfuegen(f); }
}

abstract class Baumelement {
  abstract int anzahlVor(int jahr);
  abstract Baumelement einfuegen(Fund f);
}

class Knoten extends Baumelement {
  private Fund inhalt;
  private Baumelement links = new Abschluss(), rechts = new Abschluss();
  Knoten(Fund f) { inhalt = f; }
  Baumelement einfuegen(Fund f) {
    if (f.nummer < inhalt.nummer) links = links.einfuegen(f); else rechts = rechts.einfuegen(f);
    return this;
  }

  //# knoten
  // Klasse Knoten
  public int anzahlVor(int jahr) {
    int anzahl = links.anzahlVor(jahr) + rechts.anzahlVor(jahr);
    if (inhalt.jahrGeben() < jahr) {
      anzahl = anzahl + 1;
    }
    return anzahl;
  }
  //# ende
}

class Abschluss extends Baumelement {
  Baumelement einfuegen(Fund f) { return new Knoten(f); }

  //# abschluss
  // Klasse Abschluss
  public int anzahlVor(int jahr) {
    return 0;
  }
  //# ende
}

class Fund {
  int nummer, jahr;
  Fund(int nummer, int jahr) { this.nummer = nummer; this.jahr = jahr; }
  int jahrGeben() { return jahr; }
}
