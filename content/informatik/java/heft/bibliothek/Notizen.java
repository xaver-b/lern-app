//# speichern
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class Notizen {
  private List<String> zeilen = new ArrayList<>();

  public void hinzufuegen(String text) {
    zeilen.add(text);
  }

  public void speichern(Path datei) throws IOException {
    Files.write(datei, zeilen);
  }

  public void laden(Path datei) throws IOException {
    zeilen = new ArrayList<>(Files.readAllLines(datei));
  }

  public int anzahlGeben() {
    return zeilen.size();
  }
}
//# ende
