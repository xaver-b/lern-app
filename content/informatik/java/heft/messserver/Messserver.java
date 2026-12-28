//# server
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;

public class Messserver {
  private HttpServer server;
  private Path datei;

  public Messserver(int port, Path datei) throws IOException {
    this.datei = datei;
    server = HttpServer.create(new InetSocketAddress(port), 0);
    server.createContext("/messwert", this::speichern);
    server.createContext("/anzeige", this::anzeigen);
  }

  public void starten() {
    server.start();
  }

  public void beenden() {
    server.stop(0);
  }

  // Im lokalen Netz darf jeder. Unterklassen können das ändern.
  protected boolean istErlaubt(HttpExchange anfrage) {
    return true;
  }

  private void speichern(HttpExchange anfrage) throws IOException {
    String text = new String(anfrage.getRequestBody().readAllBytes());
    if (!istErlaubt(anfrage)) {
      antworten(anfrage, 401, "nicht angemeldet");
    } else if (text.matches("raum=[0-9]{3};temp=-?[0-9]{1,2}(\\.[0-9])?")) {
      Files.writeString(datei, text + "\n",
          StandardOpenOption.CREATE, StandardOpenOption.APPEND);
      antworten(anfrage, 200, "gespeichert");
    } else { // passt nicht genau zum Protokoll
      antworten(anfrage, 400, "fehlerhafte Anfrage");
    }
  }

  private void anzeigen(HttpExchange anfrage) throws IOException {
    if (istErlaubt(anfrage)) {
      antworten(anfrage, 200, Files.exists(datei) ? Files.readString(datei) : "");
    } else {
      antworten(anfrage, 401, "nicht angemeldet");
    }
  }

  private void antworten(HttpExchange anfrage, int status, String text)
      throws IOException {
    byte[] daten = text.getBytes();
    anfrage.sendResponseHeaders(status, daten.length == 0 ? -1 : daten.length);
    anfrage.getResponseBody().write(daten);
    anfrage.close();
  }
  //# ende

  public int portGeben() {
    return server.getAddress().getPort();
  }
}
