//# baum
public class Baum {
  private Baumelement wurzel = new Abschluss();

  public void einfuegen(Datenelement neu) {
    wurzel = wurzel.einfuegen(neu); //@w1
  }

  public Datenelement suchen(String schluessel) {
    return wurzel.suchen(schluessel); //@s1
  }

  public void inorderAusgeben() {
    wurzel.inorderAusgeben(); //@i1
  }
  //# ende

  public void preorderAusgeben() { wurzel.preorderAusgeben(); }
  public void postorderAusgeben() { wurzel.postorderAusgeben(); }
  public int hoeheGeben() { return wurzel.hoeheGeben(); }
  public int anzahlGeben() { return wurzel.anzahlGeben(); }
}
