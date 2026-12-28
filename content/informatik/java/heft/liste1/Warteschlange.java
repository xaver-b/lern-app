//# warteschlange
public class Warteschlange {
  private Patient erster;

  public void einfuegen(Patient neu) {
    if (erster == null) { //@w1
      erster = neu; //@w2
    } else {
      erster.hintenEinfuegen(neu); //@w3
    }
  }

  public Patient entfernen() {
    Patient alt = erster; //@e1
    if (erster != null) { //@e2
      erster = erster.naechsterGeben(); //@e3
    }
    return alt; //@e4
  }

  public int laengeGeben() {
    if (erster == null) { //@l1
      return 0; //@l2
    }
    return erster.restlaengeGeben(); //@l3
  }

  public Patient suchen(String name) {
    if (erster == null) { //@s1
      return null; //@s2
    }
    return erster.suchen(name); //@s3
  }
}
//# ende
