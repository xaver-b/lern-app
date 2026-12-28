public class Test {
  public static void main(String[] args) {
    Pruefer.test("Normalfall: 11 Punkte sind Note 2", 2, () -> Notenrechner.note(11));
    Pruefer.test("Grenzfall: 15 Punkte", 1, () -> Notenrechner.note(15));
    Pruefer.test("Grenzfall: 0 Punkte", 6, () -> Notenrechner.note(0));
    Pruefer.test("Grenzfall: 1 Punkt", 5, () -> Notenrechner.note(1));
    Pruefer.test("Fehlerfall: 16 Punkte", -1, () -> Notenrechner.note(16));
    Pruefer.test("Durchschnitt von 10 und 13", "11.5", () -> "" + Notenrechner.durchschnitt(new int[]{10, 13}));
    Pruefer.test("Leeres Feld", "0.0", () -> "" + Notenrechner.durchschnitt(new int[0]));
    Pruefer.ende();
  }
}
