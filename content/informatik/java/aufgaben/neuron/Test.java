public class Test {
  static String tabelle(Neuron n) {
    String s = "";
    for (int a = 0; a <= 1; a++) {
      for (int b = 0; b <= 1; b++) {
        s = s + n.ausgabe(new double[]{a, b});
      }
    }
    return s;
  }
  public static void main(String[] args) {
    Pruefer.test("Summe 2*0,5 + 3*(-1)", true, () -> new Neuron(new double[]{0.5, -1}, 0).gewichteteSumme(new double[]{2, 3}) == -2);
    Pruefer.test("Gewichte 1 und 1, Schwelle 1,5: AND", "0001", () -> tabelle(new Neuron(new double[]{1, 1}, 1.5)));
    Pruefer.test("Gewichte 1 und 1, Schwelle 0,5: OR", "0111", () -> tabelle(new Neuron(new double[]{1, 1}, 0.5)));
    Pruefer.test("Genau auf der Schwelle feuert das Neuron", 1, () -> new Neuron(new double[]{1}, 2).ausgabe(new double[]{2}));
    Pruefer.ende();
  }
}
