//# model
import java.util.ArrayList;

// Model: Daten und Regeln, weiß nichts von der Oberfläche
public class Zaehler {
  private int stand = 0;
  private ArrayList<Beobachter> beobachter = new ArrayList<>();

  public void anmelden(Beobachter b) {
    beobachter.add(b); //@m1
  }

  public void abmelden(Beobachter b) {
    beobachter.remove(b);
  }

  public void erhoehen() {
    stand++; //@m2
    benachrichtigen(); //@m3
  }

  private void benachrichtigen() {
    for (Beobachter b : beobachter) { //@m4
      b.aktualisieren(stand); //@m5
    }
  }
}
//# ende
