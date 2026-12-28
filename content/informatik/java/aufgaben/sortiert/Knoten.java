public class Knoten extends Listenelement {
  private Datenelement inhalt;
  private Listenelement naechster;

  public Knoten(Datenelement inhalt, Listenelement naechster) {
    this.inhalt = inhalt;
    this.naechster = naechster;
  }

  @Override
  public Listenelement hintenEinfuegen(Datenelement neu) {
    naechster = naechster.hintenEinfuegen(neu);
    return this;
  }

  @Override
  public int restlaengeGeben() {
    return 1 + naechster.restlaengeGeben();
  }

  @Override
  public Datenelement suchen(String schluessel) {
    if (inhalt.schluesselIstGleich(schluessel)) {
      return inhalt;
    }
    return naechster.suchen(schluessel);
  }

  @Override
  public Listenelement sortiertEinfuegen(Datenelement neu) {
    if (neu.istKleinerAls(inhalt)) {
      return new Knoten(neu, this);
    }
    naechster = naechster.sortiertEinfuegen(neu);
    return this;
  }

  @Override
  public Listenelement entfernen(String schluessel) {
    if (inhalt.schluesselIstGleich(schluessel)) {
      return naechster;
    }
    naechster = naechster.entfernen(schluessel);
    return this;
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
