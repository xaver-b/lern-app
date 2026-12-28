public class Knoten {
  private Patient inhalt;
  private Knoten naechster;

  public Knoten(Patient inhalt, Knoten naechster) {
    this.inhalt = inhalt;
    this.naechster = naechster;
  }

  public void hintenEinfuegen(Patient neu) {
    if (naechster == null) {
      naechster = new Knoten(neu, null);
    } else {
      naechster.hintenEinfuegen(neu);
    }
  }

  public int restlaengeGeben() {
    if (naechster == null) {
      return 1;
    }
    return 1 + naechster.restlaengeGeben();
  }

  public Patient suchen(String name) {
    if (inhalt.nameGeben().equals(name)) {
      return inhalt;
    }
    if (naechster == null) {
      return null;
    }
    return naechster.suchen(name);
  }

  public Patient inhaltGeben() {
    return inhalt;
  }

  public Knoten naechsterGeben() {
    return naechster;
  }
}
