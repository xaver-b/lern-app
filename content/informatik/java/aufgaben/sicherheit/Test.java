public class Test {
  static Zugang neu() {
    Zugang z = new Zugang();
    z.registrieren("A", "k7#x");
    z.registrieren("B", "p2!m");
    return z;
  }
  public static void main(String[] args) {
    Pruefer.test("Richtiger Schlüssel", true, () -> neu().pruefen("A", "k7#x", 1));
    Pruefer.test("Schlüssel eines anderen Geräts", false, () -> neu().pruefen("A", "p2!m", 1));
    Pruefer.test("Unbekanntes Gerät wird abgelehnt", false, () -> neu().pruefen("X", "k7#x", 1));
    Pruefer.test("Gesperrt nach 3 Fehlern, auch mit richtigem Schlüssel", false, () -> {
      Zugang z = neu();
      for (int i = 0; i < 3; i++) z.pruefen("A", "falsch", 1);
      return z.pruefen("A", "k7#x", 1);
    });
    Pruefer.test("Anderes Gerät ist nicht betroffen", true, () -> {
      Zugang z = neu();
      for (int i = 0; i < 3; i++) z.pruefen("A", "falsch", 1);
      return z.pruefen("B", "p2!m", 1) && z.istGesperrt("A") && !z.istGesperrt("B");
    });
    Pruefer.test("Erfolg setzt den Zähler zurück", false, () -> {
      Zugang z = neu();
      z.pruefen("A", "1", 1);
      z.pruefen("A", "2", 1);
      z.pruefen("A", "k7#x", 1);
      z.pruefen("A", "3", 2);
      return z.istGesperrt("A");
    });
    Pruefer.test("Wiederholte Nachricht wird abgelehnt", "true false true false", () -> {
      Zugang z = neu();
      return z.pruefen("A", "k7#x", 5) + " " + z.pruefen("A", "k7#x", 5) + " " + z.pruefen("A", "k7#x", 6) + " " + z.pruefen("A", "k7#x", 2);
    });
    Pruefer.test("Falscher Schlüssel verbraucht keine Nummer", true, () -> {
      Zugang z = neu();
      z.pruefen("A", "falsch", 100);
      return z.pruefen("A", "k7#x", 1);
    });
    Pruefer.ende();
  }
}
