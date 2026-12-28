public class Abschluss extends Listenelement {
  @Override
  public Listenelement hintenEinfuegen(Datenelement neu) {
    return new Knoten(neu, this);
  }

  @Override
  public int restlaengeGeben() {
    return 0;
  }

  @Override
  public Datenelement suchen(String schluessel) {
    return null;
  }

  @Override
  public Listenelement sortiertEinfuegen(Datenelement neu) {
    return new Knoten(neu, this);
  }

  @Override
  public Listenelement entfernen(String schluessel) {
    return this;
  }

  @Override
  public Datenelement inhaltGeben() {
    return null;
  }

  @Override
  public Listenelement naechsterGeben() {
    return this;
  }
}
