public class Liste {
  private Listenelement anfang = new Abschluss();

  public void hintenEinfuegen(Datenelement neu) {
    anfang = anfang.hintenEinfuegen(neu);
  }

  public void vorneEinfuegen(Datenelement neu) {
    anfang = new Knoten(neu, anfang);
  }

  public Datenelement vorneEntfernen() {
    Datenelement alt = anfang.inhaltGeben();
    anfang = anfang.naechsterGeben();
    return alt;
  }

  public int laengeGeben() {
    return anfang.restlaengeGeben();
  }

  public Datenelement suchen(String schluessel) {
    return anfang.suchen(schluessel);
  }

  public void sortiertEinfuegen(Datenelement neu) {
    anfang = anfang.sortiertEinfuegen(neu);
  }

  public void entfernen(String schluessel) {
    anfang = anfang.entfernen(schluessel);
  }
}
