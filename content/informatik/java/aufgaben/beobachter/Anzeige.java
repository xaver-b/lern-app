public class Anzeige implements Beobachter {
  private String text = "noch kein Wert";

  public void aktualisieren(double temperatur) {
    text = temperatur + " Grad";
  }

  public String textGeben() {
    return text;
  }
}
