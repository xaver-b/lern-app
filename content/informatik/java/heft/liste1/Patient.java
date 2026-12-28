//# patient
public class Patient {
  private String name;
  private Patient naechster;

  public Patient(String name) {
    this.name = name;
  }

  public void hintenEinfuegen(Patient neu) {
    if (naechster == null) { //@k1
      naechster = neu; //@k2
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

  public Patient suchen(String gesucht) {
    if (name.equals(gesucht)) { //@s1
      return this; //@s2
    }
    if (naechster == null) { //@s3
      return null; //@s4
    }
    return naechster.suchen(gesucht); //@s5
  }

  public Patient naechsterGeben() {
    return naechster;
  }
}
//# ende
