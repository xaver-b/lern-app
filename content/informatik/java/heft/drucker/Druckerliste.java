//# liste
public class Druckerliste {
  private Listenelement anfang = new Abschluss();

  public void einfuegen(Auftrag neu) {
    anfang = anfang.einfuegen(neu);
  }

  public int seitenVorher(String name) {
    return anfang.seitenVorher(name);
  }

  public void seitenAendern(String name, int seiten) {
    anfang.seitenAendern(name, seiten);
  }
}

abstract class Listenelement {
  public abstract Listenelement einfuegen(Auftrag neu);
  public abstract int seitenVorher(String name);
  public abstract void seitenAendern(String name, int seiten);
}
//# ende

//# knoten
class Knoten extends Listenelement {
  private Auftrag inhalt;
  private Listenelement naechster;

  public Knoten(Auftrag inhalt, Listenelement naechster) {
    this.inhalt = inhalt;
    this.naechster = naechster;
  }

  public Listenelement einfuegen(Auftrag neu) {
    if (neu.istEilig() && !inhalt.istEilig()) {
      return new Knoten(neu, this);
    }
    naechster = naechster.einfuegen(neu);
    return this;
  }

  public int seitenVorher(String name) {
    if (inhalt.nameGeben().equals(name)) {
      return 0;
    }
    return inhalt.seitenGeben() + naechster.seitenVorher(name);
  }

  public void seitenAendern(String name, int seiten) {
    if (inhalt.nameGeben().equals(name)) {
      inhalt.seitenSetzen(seiten);
    } else {
      naechster.seitenAendern(name, seiten);
    }
  }
}
//# ende

//# abschluss
class Abschluss extends Listenelement {
  public Listenelement einfuegen(Auftrag neu) {
    return new Knoten(neu, this);
  }

  public int seitenVorher(String name) {
    return 0;
  }

  public void seitenAendern(String name, int seiten) {
    // nicht gefunden, nichts zu tun
  }
}
//# ende

class Auftrag {
  private String name;
  private int seiten;
  private boolean eilig;

  Auftrag(String name, int seiten, boolean eilig) {
    this.name = name;
    this.seiten = seiten;
    this.eilig = eilig;
  }

  String nameGeben() { return name; }
  int seitenGeben() { return seiten; }
  void seitenSetzen(int neu) { seiten = neu; }
  boolean istEilig() { return eilig; }
}
