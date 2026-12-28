//# liste
public class Liste {
  private Listenelement anfang = new Abschluss();

  public void hintenEinfuegen(Datenelement neu) {
    anfang = anfang.hintenEinfuegen(neu); //@w1
  }

  public void vorneEinfuegen(Datenelement neu) {
    anfang = new Knoten(neu, anfang); //@v1
  }

  public Datenelement vorneEntfernen() {
    Datenelement alt = anfang.inhaltGeben(); //@e1
    anfang = anfang.naechsterGeben(); //@e2
    return alt; //@e3
  }

  public int laengeGeben() {
    return anfang.restlaengeGeben(); //@l1
  }

  public Datenelement suchen(String schluessel) {
    return anfang.suchen(schluessel); //@s1
  }

  public void sortiertEinfuegen(Datenelement neu) {
    anfang = anfang.sortiertEinfuegen(neu); //@o1
  }

  public void entfernen(String schluessel) {
    anfang = anfang.entfernen(schluessel); //@x1
  }
}
//# ende
