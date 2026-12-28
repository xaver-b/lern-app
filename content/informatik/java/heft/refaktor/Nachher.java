public class Nachher {
  //# nachher
  private static final int KIND_UNTER = 14;
  private static final int SENIOR_AB = 65;
  private static final double FAKTOR_KIND = 0.5;
  private static final double FAKTOR_SENIOR = 0.8;

  /**
   * Berechnet den Eintrittspreis abhängig vom Alter.
   * @param grundpreis Preis für Erwachsene in Euro
   * @param alter Alter in Jahren
   * @return Preis in Euro, bei Ermäßigung auf Cent gerundet
   */
  public double preisBerechnen(double grundpreis, int alter) {
    if (alter < KIND_UNTER) {
      return aufCentRunden(grundpreis * FAKTOR_KIND);
    }
    if (alter >= SENIOR_AB) {
      return aufCentRunden(grundpreis * FAKTOR_SENIOR);
    }
    return grundpreis;
  }

  private double aufCentRunden(double betrag) {
    return Math.round(betrag * 100) / 100.0;
  }
  //# ende
}
