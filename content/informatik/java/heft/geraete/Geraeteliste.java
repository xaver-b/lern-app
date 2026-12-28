//# model
import java.util.ArrayList;

public class Geraeteliste {
  private ArrayList<String> namen = new ArrayList<>();

  /** Fügt ein Gerät hinzu. Leere Namen und doppelte Geräte werden abgelehnt. */
  public boolean hinzufuegen(String name) {
    if (name.isBlank() || namen.contains(name)) {
      return false;
    }
    namen.add(name);
    return true;
  }

  public int anzahlGeben() {
    return namen.size();
  }
}
//# ende
