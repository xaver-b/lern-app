//# knoten
public class Knoten {
  private Datenelement inhalt;
  private Knoten naechster;

  public Knoten(Datenelement inhalt, Knoten naechster) {
    this.inhalt = inhalt;
    this.naechster = naechster;
  }

  public void hintenEinfuegen(Datenelement neu) {
    if (naechster == null) { //@k1
      naechster = new Knoten(neu, null); //@k2
    } else {
      naechster.hintenEinfuegen(neu); //@k3
    }
  }

  public int restlaengeGeben() {
    if (naechster == null) { //@l1
      return 1; //@l2
    }
    return 1 + naechster.restlaengeGeben(); //@l3
  }

  public Datenelement suchen(String schluessel) {
    if (inhalt.schluesselIstGleich(schluessel)) { //@s1
      return inhalt; //@s2
    }
    if (naechster == null) { //@s3
      return null; //@s4
    }
    return naechster.suchen(schluessel); //@s5
  }

  public Datenelement inhaltGeben() {
    return inhalt;
  }

  public Knoten naechsterGeben() {
    return naechster;
  }
}
//# ende
