//# wort
public class Wort implements Datenelement {
  private String deutsch;

  public Wort(String deutsch) {
    this.deutsch = deutsch;
  }

  public boolean schluesselIstGleich(String schluessel) {
    return deutsch.equals(schluessel);
  }

  public boolean schluesselIstGroesserAls(String schluessel) {
    return deutsch.compareTo(schluessel) > 0;
  }

  public boolean istKleinerAls(Datenelement anderes) {
    return deutsch.compareTo(anderes.infoGeben()) < 0;
  }

  public String infoGeben() {
    return deutsch;
  }
}
//# ende
