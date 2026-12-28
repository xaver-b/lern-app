import java.util.ArrayList;
import java.util.List;

public class Inventar {
  private List<Geraet> geraete = new ArrayList<>();

  public void hinzufuegen(Geraet g) {
    geraete.add(g);
  }

  public double gesamtwert() {
    double summe = 0;
    for (Geraet g : geraete) {
      summe = summe + g.wertGeben();
    }
    return summe;
  }

  /** Namen aller Geräte in einem Raum in alphabetischer Reihenfolge. */
  public List<String> imRaum(String raum) {
    List<String> namen = new ArrayList<>();
    for (Geraet g : geraete) {
      if (g.raumGeben().equals(raum)) {
        namen.add(g.nameGeben());
      }
    }
    namen.sort(null);
    return namen;
  }

  /** Das wertvollste Gerät oder null, wenn das Inventar leer ist. */
  public Geraet wertvollstes() {
    Geraet bestes = null;
    for (Geraet g : geraete) {
      if (bestes == null || g.wertGeben() > bestes.wertGeben()) {
        bestes = g;
      }
    }
    return bestes;
  }
}
