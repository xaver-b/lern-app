public class Turingmaschine {
  private Regel[] regeln;
  private char[] band = new char[100];
  private int kopf = 50;

  public Turingmaschine(Regel[] regeln) {
    this.regeln = regeln;
  }

  private Regel regelSuchen(String zustand, char zeichen) {
    for (Regel r : regeln) {
      if (r.zustand.equals(zustand) && r.liest == zeichen) {
        return r;
      }
    }
    return null;
  }

  /** Startet in "start" ganz links im Wort. Liefert true, wenn "ende" erreicht wird. */
  public boolean ausfuehren(String wort) {
    for (int i = 0; i < band.length; i++) {
      band[i] = '#'; // leeres Feld
    }
    kopf = 50;
    for (int i = 0; i < wort.length(); i++) {
      band[kopf + i] = wort.charAt(i);
    }
    String zustand = "start";
    while (!zustand.equals("ende")) {
      Regel r = regelSuchen(zustand, band[kopf]);
      if (r == null) {
        return false;
      }
      band[kopf] = r.schreibt;
      kopf = kopf + r.bewegung;
      zustand = r.neu;
    }
    return true;
  }

  /** Bandinhalt ohne leere Felder am Rand. */
  public String bandGeben() {
    return new String(band).replace('#', ' ').trim();
  }
}
