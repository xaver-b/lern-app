import java.util.ArrayList;

public class Thermometer {
  private double temperatur = 20.0;
  private ArrayList<Beobachter> beobachter = new ArrayList<>();

  public void anmelden(Beobachter b) {
    beobachter.add(b);
  }

  public void abmelden(Beobachter b) {
    beobachter.remove(b);
  }

  /** Benachrichtigt alle Beobachter, aber nur wenn sich der Wert ändert. */
  public void temperaturSetzen(double neu) {
    if (neu != temperatur) {
      temperatur = neu;
      for (Beobachter b : beobachter) {
        b.aktualisieren(temperatur);
      }
    }
  }
}
