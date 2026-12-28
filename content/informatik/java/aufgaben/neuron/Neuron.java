public class Neuron {
  private double[] gewichte;
  private double schwellenwert;

  public Neuron(double[] gewichte, double schwellenwert) {
    this.gewichte = gewichte;
    this.schwellenwert = schwellenwert;
  }

  /** Summe aller Eingaben mal Gewicht. */
  public double gewichteteSumme(double[] eingabe) {
    double summe = 0;
    for (int i = 0; i < gewichte.length; i++) {
      summe = summe + gewichte[i] * eingabe[i];
    }
    return summe;
  }

  /** Heaviside-Funktion: 1, wenn die Summe den Schwellenwert erreicht, sonst 0. */
  public int ausgabe(double[] eingabe) {
    if (gewichteteSumme(eingabe) >= schwellenwert) {
      return 1;
    }
    return 0;
  }
}
