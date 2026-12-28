public class Test {
  static String zeige(String nachricht) {
    Messwert m = Protokoll.lesen(nachricht);
    return m == null ? "abgelehnt" : m.raum + " hat " + m.temperatur;
  }
  public static void main(String[] args) {
    Pruefer.test("schreiben", "raum=101;temp=21.5", () -> Protokoll.schreiben(new Messwert("101", 21.5)));
    Pruefer.test("lesen", "101 hat 21.5", () -> zeige("raum=101;temp=21.5"));
    Pruefer.test("negative Temperatur", "102 hat -3.0", () -> zeige("raum=102;temp=-3"));
    Pruefer.test("Teil fehlt", "abgelehnt", () -> zeige("raum=101"));
    Pruefer.test("falsche Bezeichnung", "abgelehnt", () -> zeige("raum=101;druck=5"));
    Pruefer.test("keine Zahl", "abgelehnt", () -> zeige("raum=101;temp=warm"));
    Pruefer.test("Raum ohne drei Ziffern", "abgelehnt", () -> zeige("raum=Keller;temp=20"));
    Pruefer.test("zu viele Stellen", "abgelehnt", () -> zeige("raum=101;temp=123.45"));
    Pruefer.test("Zusatz am Ende", "abgelehnt", () -> zeige("raum=101;temp=21.5;"));
    Pruefer.test("NaN ist keine Temperatur", "abgelehnt", () -> zeige("raum=101;temp=NaN"));
    Pruefer.ende();
  }
}
