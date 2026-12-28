public class Netz {
  /** Eine Schicht mit Identität als Aktivierung. gewichte[j][i] führt von Neuron i zu Neuron j der nächsten Schicht. */
  public static double[] schicht(double[][] gewichte, double[] eingabe) {
    double[] ausgabe = new double[gewichte.length];
    for (int j = 0; j < gewichte.length; j++) {
      for (int i = 0; i < eingabe.length; i++) {
        ausgabe[j] = ausgabe[j] + gewichte[j][i] * eingabe[i];
      }
    }
    return ausgabe;
  }

  /** Alle Schichten nacheinander durchrechnen. */
  public static double[] forward(double[][][] netz, double[] eingabe) {
    double[] werte = eingabe;
    for (double[][] gewichte : netz) {
      werte = schicht(gewichte, werte);
    }
    return werte;
  }

  /** Summe der quadrierten Abweichungen. */
  public static double kosten(double[] ausgabe, double[] soll) {
    double summe = 0;
    for (int i = 0; i < soll.length; i++) {
      double abweichung = ausgabe[i] - soll[i];
      summe = summe + abweichung * abweichung;
    }
    return summe;
  }
}
