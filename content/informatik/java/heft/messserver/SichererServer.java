import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.nio.file.Path;
import java.util.Map;

//# sicher
public class SichererServer extends Messserver {
  private Map<String, String> schluessel; // Gerät -> eigener Schlüssel

  public SichererServer(int port, Path datei, Map<String, String> schluessel)
      throws IOException {
    super(port, datei);
    this.schluessel = schluessel;
  }

  @Override
  protected boolean istErlaubt(HttpExchange anfrage) {
    String geraet = anfrage.getRequestHeaders().getFirst("Geraet");
    String eingabe = anfrage.getRequestHeaders().getFirst("Schluessel");
    return geraet != null && eingabe != null
        && eingabe.equals(schluessel.get(geraet));
  }
}
//# ende
