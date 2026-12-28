public class Playlist {
  private Eintrag anfang = new Ende();

  public void hinzufuegen(Lied lied) {
    anfang = anfang.hinzufuegen(lied);
  }

  public int gesamtdauer() {
    return anfang.restdauer();
  }

  public int laengerAls(int sekunden) {
    return anfang.laengerAls(sekunden);
  }
}

abstract class Eintrag {
  abstract Eintrag hinzufuegen(Lied lied);
  abstract int restdauer();
  abstract int laengerAls(int sekunden);
}

class Titel extends Eintrag {
  private Lied inhalt;
  private Eintrag naechster;

  Titel(Lied inhalt, Eintrag naechster) {
    this.inhalt = inhalt;
    this.naechster = naechster;
  }

  Eintrag hinzufuegen(Lied lied) {
    naechster = naechster.hinzufuegen(lied);
    return this;
  }

  //# titel
  // Klasse Titel
  int restdauer() {
    return inhalt.dauerGeben() + naechster.restdauer();
  }

  int laengerAls(int sekunden) {
    if (inhalt.dauerGeben() > sekunden) {
      return 1 + naechster.laengerAls(sekunden);
    }
    return naechster.laengerAls(sekunden);
  }
  //# ende
}

class Ende extends Eintrag {
  Eintrag hinzufuegen(Lied lied) {
    return new Titel(lied, this);
  }

  //# ende_klasse
  // Klasse Ende
  int restdauer() {
    return 0;
  }

  int laengerAls(int sekunden) {
    return 0;
  }
  //# ende
}

class Lied {
  private int dauer;

  Lied(int dauer) {
    this.dauer = dauer;
  }

  int dauerGeben() {
    return dauer;
  }
}
