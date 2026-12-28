//# patient
public class Patient implements Datenelement {
  private String name;

  public Patient(String name) {
    this.name = name;
  }

  @Override
  public boolean schluesselIstGleich(String schluessel) {
    return name.equals(schluessel);
  }

  @Override
  public boolean istKleinerAls(Datenelement anderes) {
    return name.compareTo(anderes.infoGeben()) < 0;
  }

  @Override
  public String infoGeben() {
    return name;
  }
}
//# ende
