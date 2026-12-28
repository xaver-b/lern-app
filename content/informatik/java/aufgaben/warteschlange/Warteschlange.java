public class Warteschlange {
  private Knoten anfang;

  public void einfuegen(Patient neu) {
    if (anfang == null) {
      anfang = new Knoten(neu, null);
    } else {
      anfang.hintenEinfuegen(neu);
    }
  }

  public Patient entfernen() {
    if (anfang == null) {
      return null;
    }
    Patient alt = anfang.inhaltGeben();
    anfang = anfang.naechsterGeben();
    return alt;
  }

  public int laengeGeben() {
    if (anfang == null) {
      return 0;
    }
    return anfang.restlaengeGeben();
  }

  public Patient suchen(String name) {
    if (anfang == null) {
      return null;
    }
    return anfang.suchen(name);
  }
}
