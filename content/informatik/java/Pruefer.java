import java.util.function.Supplier;

/** Kleiner Testhelfer: läuft in der App und genauso am PC. */
public class Pruefer {
  private static int gut = 0, alle = 0;

  public static void test(String name, Object erwartet, Supplier<Object> aufruf) {
    alle++;
    try {
      Object erhalten = aufruf.get();
      if (String.valueOf(erwartet).equals(String.valueOf(erhalten))) {
        gut++;
        System.out.println("[OK] " + name);
      } else {
        System.out.println("[FEHLER] " + name + " | erwartet: " + erwartet + " | erhalten: " + erhalten);
      }
    } catch (RuntimeException e) {
      System.out.println("[FEHLER] " + name + " | erwartet: " + erwartet + " | Ausnahme: " + e.getClass().getSimpleName());
    }
  }

  public static void ende() {
    System.out.println("[ENDE] " + gut + " von " + alle);
  }
}
