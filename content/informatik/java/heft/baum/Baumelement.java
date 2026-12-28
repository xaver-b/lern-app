//# baumelement
public abstract class Baumelement {
  public abstract Baumelement einfuegen(Datenelement neu);
  public abstract Datenelement suchen(String schluessel);
  public abstract void preorderAusgeben();
  public abstract void inorderAusgeben();
  public abstract void postorderAusgeben();
  public abstract int hoeheGeben();
  public abstract int anzahlGeben();
}
//# ende
