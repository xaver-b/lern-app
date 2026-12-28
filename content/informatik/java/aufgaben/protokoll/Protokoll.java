public class Protokoll {
  /** Baut eine Nachricht der Form "raum=101;temp=21.5". */
  public static String schreiben(Messwert m) {
    return "raum=" + m.raum + ";temp=" + m.temperatur;
  }

  /** Liest eine Nachricht. Liefert null, wenn sie nicht zum Protokoll passt. */
  public static Messwert lesen(String nachricht) {
    if (!nachricht.matches("raum=[0-9]{3};temp=-?[0-9]{1,2}(\\.[0-9])?")) {
      return null;
    }
    String[] teile = nachricht.split(";");
    String raum = teile[0].substring(5);
    double temperatur = Double.parseDouble(teile[1].substring(5));
    return new Messwert(raum, temperatur);
  }
}
