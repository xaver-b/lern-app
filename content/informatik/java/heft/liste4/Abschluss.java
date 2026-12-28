//# abschluss
public class Abschluss extends Listenelement {
  @Override
  public Listenelement hintenEinfuegen(Datenelement neu) {
    return new Knoten(neu, this); //@k1
  }

  @Override
  public int restlaengeGeben() {
    return 0; //@l1
  }

  @Override
  public Datenelement suchen(String schluessel) {
    return null; //@s1
  }

  @Override
  public Listenelement sortiertEinfuegen(Datenelement neu) {
    return new Knoten(neu, this); //@o1
  }

  @Override
  public Listenelement entfernen(String schluessel) {
    return this; //@x1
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
//# ende
