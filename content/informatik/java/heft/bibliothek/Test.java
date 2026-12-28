public class Test {
  public static void main(String[] args) {
    Pruefer.test("speichern und laden", 2, () -> {
      try {
        java.nio.file.Path p = java.nio.file.Files.createTempFile("notiz", ".txt");
        Notizen a = new Notizen(); a.hinzufuegen("eins"); a.hinzufuegen("zwei"); a.speichern(p);
        Notizen b = new Notizen(); b.laden(p); java.nio.file.Files.delete(p);
        return b.anzahlGeben();
      } catch (java.io.IOException e) { return -1; }
    });
    Pruefer.ende();
  }
}
