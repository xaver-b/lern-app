public class Geraet {
  private String name;
  private String raum;
  private double wert;

  public Geraet(String name, String raum, double wert) {
    this.name = name;
    this.raum = raum;
    this.wert = wert;
  }

  public String nameGeben() {
    return name;
  }

  public String raumGeben() {
    return raum;
  }

  public double wertGeben() {
    return wert;
  }
}
