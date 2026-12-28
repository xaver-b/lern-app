//# listenelement
public abstract class Listenelement {
  public abstract Listenelement hintenEinfuegen(Datenelement neu);
  public abstract Listenelement sortiertEinfuegen(Datenelement neu);
  public abstract Listenelement entfernen(String schluessel);
  public abstract Datenelement suchen(String schluessel);
  public abstract int restlaengeGeben();
  public abstract Datenelement inhaltGeben();
  public abstract Listenelement naechsterGeben();
}
//# ende
