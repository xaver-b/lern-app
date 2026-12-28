//# warteschlange
public class Warteschlange {
  private Knoten anfang;

  public void einfuegen(Patient neu) {
    if (anfang == null) { //@w1
      anfang = new Knoten(neu, null); //@w2
    } else {
      anfang.hintenEinfuegen(neu); //@w3
    }
  }

  public Patient entfernen() {
    if (anfang == null) { //@e1
      return null; //@e2
    }
    Patient alt = anfang.inhaltGeben(); //@e3
    anfang = anfang.naechsterGeben(); //@e4
    return alt; //@e5
  }

  public int laengeGeben() {
    if (anfang == null) { //@l1
      return 0; //@l2
    }
    return anfang.restlaengeGeben(); //@l3
  }

  public Patient suchen(String name) {
    if (anfang == null) { //@s1
      return null; //@s2
    }
    return anfang.suchen(name); //@s3
  }
}
//# ende
