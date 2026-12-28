public class Abschluss extends Baumelement {
  public Baumelement einfuegen(int zahl) {
    return new Knoten(zahl);
  }

  public boolean enthaelt(int zahl) {
    return false;
  }

  public String sortiert() {
    return "";
  }
}
