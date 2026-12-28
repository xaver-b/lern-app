import java.util.LinkedList;

public class Scheduler {
  /** Alle Prozesse sind zum Zeitpunkt 0 bereit. Ergebnis: Belegung des Prozessors, z. B. "AABBA". */
  public static String roundRobin(String[] namen, int[] dauer, int scheibe) {
    LinkedList<Integer> bereit = new LinkedList<>();
    int[] rest = new int[dauer.length];
    for (int i = 0; i < namen.length; i++) {
      bereit.add(i);
      rest[i] = dauer[i];
    }
    String ablauf = "";
    while (!bereit.isEmpty()) {
      int p = bereit.removeFirst();
      for (int t = 0; t < scheibe && rest[p] > 0; t++) {
        ablauf = ablauf + namen[p];
        rest[p]--;
      }
      if (rest[p] > 0) {
        bereit.addLast(p);
      }
    }
    return ablauf;
  }

  /** Mittlere Wartezeit bei First Come First Served, wenn alle zum Zeitpunkt 0 bereit sind. */
  public static double mittlereWartezeit(int[] dauer) {
    int beginn = 0;
    int summe = 0;
    for (int d : dauer) {
      summe = summe + beginn;
      beginn = beginn + d;
    }
    return (double) summe / dauer.length;
  }
}
