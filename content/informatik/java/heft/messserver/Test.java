import java.net.URI;
import java.net.http.*;
import java.nio.file.*;
import java.util.Map;
public class Test {
  static String sende(int port, String weg, String t, String... kopf) throws Exception {
    HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://localhost:" + port + "/" + weg));
    if (kopf.length > 0) b.headers(kopf);
    HttpResponse<String> r = HttpClient.newHttpClient().send((t == null ? b.GET() : b.POST(HttpRequest.BodyPublishers.ofString(t))).build(), HttpResponse.BodyHandlers.ofString());
    return r.statusCode() + (t == null ? " " + r.body().trim().replace("\n", " | ") : "");
  }
  public static void main(String[] args) {
    Pruefer.test("Server speichert nur Gültiges und zeigt es an", "200 400 200 200 raum=101;temp=21.5 | raum=102;temp=-3", () -> {
      try {
        Path p = Files.createTempFile("mess", ".txt");
        Messserver s = new Messserver(0, p); s.starten(); int port = s.portGeben();
        String r = sende(port, "messwert", "raum=101;temp=21.5") + " " + sende(port, "messwert", "raum=1;DROP") + " " + sende(port, "messwert", "raum=102;temp=-3") + " " + sende(port, "anzeige", null);
        s.beenden(); Files.delete(p); return r;
      } catch (Exception e) { return e.toString(); }
    });
    Pruefer.test("Sicherer Server verlangt den Schlüssel", "401 401 401 200 401 nicht angemeldet 200 raum=101;temp=20", () -> {
      try {
        Path p = Files.createTempFile("mess", ".txt");
        Messserver s = new SichererServer(0, p, Map.of("station1", "k7#x")); s.starten(); int port = s.portGeben(); String t = "raum=101;temp=20";
        String r = sende(port, "messwert", t) + " " + sende(port, "messwert", t, "Geraet", "station1", "Schluessel", "falsch") + " " + sende(port, "messwert", t, "Geraet", "station2", "Schluessel", "k7#x") + " " + sende(port, "messwert", t, "Geraet", "station1", "Schluessel", "k7#x") + " " + sende(port, "anzeige", null) + " " + sende(port, "anzeige", null, "Geraet", "station1", "Schluessel", "k7#x");
        s.beenden(); Files.delete(p); return r;
      } catch (Exception e) { return e.toString(); }
    });
    Pruefer.ende(); System.exit(0);
  }
}
