//# abschluss
public class Abschluss extends Baumelement {
  @Override
  public Baumelement einfuegen(Datenelement neu) {
    return new Knoten(neu, new Abschluss(), new Abschluss()); //@e1
  }

  @Override
  public Datenelement suchen(String schluessel) {
    return null; //@s1
  }

  @Override
  public void inorderAusgeben() {
  }

  @Override
  public int hoeheGeben() {
    return -1; // so hat ein einzelner Knoten die Höhe 0
  }
  //# ende

  @Override
  public void preorderAusgeben() {
  }

  @Override
  public void postorderAusgeben() {
  }

  @Override
  public int anzahlGeben() {
    return 0;
  }
}
