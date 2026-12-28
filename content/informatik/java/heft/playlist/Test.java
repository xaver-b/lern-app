public class Test {
  public static void main(String[] args) {
    Playlist p = new Playlist();
    Pruefer.test("leer", 0, p::gesamtdauer);
    for (int d : new int[]{180, 240, 200}) p.hinzufuegen(new Lied(d));
    Pruefer.test("Dauer", 620, p::gesamtdauer);
    Pruefer.test("länger als 190", 2, () -> p.laengerAls(190));
    Pruefer.ende();
  }
}
