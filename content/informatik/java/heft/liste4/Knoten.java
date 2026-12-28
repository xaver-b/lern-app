//# knoten
public class Knoten extends Listenelement {
  private Datenelement inhalt;
  private Listenelement naechster;

  public Knoten(Datenelement inhalt, Listenelement naechster) {
    this.inhalt = inhalt;
    this.naechster = naechster;
  }

  @Override
  public Listenelement hintenEinfuegen(Datenelement neu) {
    naechster = naechster.hintenEinfuegen(neu); //@k1
    return this; //@k2
  }

  @Override
  public int restlaengeGeben() {
    return 1 + naechster.restlaengeGeben(); //@l1
  }

  @Override
  public Datenelement suchen(String schluessel) {
    if (inhalt.schluesselIstGleich(schluessel)) { //@s1
      return inhalt; //@s2
    }
    return naechster.suchen(schluessel); //@s3
  }

  @Override
  public Listenelement sortiertEinfuegen(Datenelement neu) {
    if (neu.istKleinerAls(inhalt)) { //@o1
      return new Knoten(neu, this); //@o2
    }
    naechster = naechster.sortiertEinfuegen(neu); //@o3
    return this; //@o4
  }

  @Override
  public Listenelement entfernen(String schluessel) {
    if (inhalt.schluesselIstGleich(schluessel)) { //@x1
      return naechster; //@x2
    }
    naechster = naechster.entfernen(schluessel); //@x3
    return this; //@x4
  }

  @Override
  public Datenelement inhaltGeben() {
    return inhalt;
  }

  @Override
  public Listenelement naechsterGeben() {
    return naechster;
  }
}
//# ende
