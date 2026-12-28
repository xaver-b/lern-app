import java.util.HashMap;

public class Zugang {
  private HashMap<String, String> schluessel = new HashMap<>();
  private HashMap<String, Integer> fehlversuche = new HashMap<>();
  private HashMap<String, Integer> letzteNummer = new HashMap<>();

  public void registrieren(String geraet, String neuerSchluessel) {
    schluessel.put(geraet, neuerSchluessel);
    fehlversuche.put(geraet, 0);
    letzteNummer.put(geraet, 0);
  }

  /** true, wenn die Nachricht angenommen wird. */
  public boolean pruefen(String geraet, String eingabe, int nummer) {
    if (!schluessel.containsKey(geraet) || istGesperrt(geraet)) {
      return false;
    }
    if (!eingabe.equals(schluessel.get(geraet))) {
      fehlversuche.put(geraet, fehlversuche.get(geraet) + 1);
      return false;
    }
    fehlversuche.put(geraet, 0);
    if (nummer <= letzteNummer.get(geraet)) {
      return false; // alte Nachricht, vielleicht mitgeschnitten
    }
    letzteNummer.put(geraet, nummer);
    return true;
  }

  public boolean istGesperrt(String geraet) {
    return fehlversuche.getOrDefault(geraet, 0) >= 3;
  }
}
