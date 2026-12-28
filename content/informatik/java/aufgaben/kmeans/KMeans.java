public class KMeans {
  /** Nummer des nächstgelegenen Zentrums für jeden Punkt. Bei Gleichstand gilt die kleinere Nummer. */
  public static int[] zuordnen(Punkt[] punkte, Punkt[] zentren) {
    int[] cluster = new int[punkte.length];
    for (int i = 0; i < punkte.length; i++) {
      for (int z = 1; z < zentren.length; z++) {
        if (punkte[i].abstandQuadrat(zentren[z]) < punkte[i].abstandQuadrat(zentren[cluster[i]])) {
          cluster[i] = z;
        }
      }
    }
    return cluster;
  }

  /** Setzt jedes Zentrum in den Schwerpunkt seines Clusters. true, wenn sich ein Zentrum bewegt hat. */
  public static boolean verschieben(Punkt[] punkte, int[] cluster, Punkt[] zentren) {
    boolean bewegt = false;
    for (int z = 0; z < zentren.length; z++) {
      double summeX = 0;
      double summeY = 0;
      int anzahl = 0;
      for (int i = 0; i < punkte.length; i++) {
        if (cluster[i] == z) {
          summeX = summeX + punkte[i].x;
          summeY = summeY + punkte[i].y;
          anzahl++;
        }
      }
      if (anzahl > 0) {
        double x = summeX / anzahl;
        double y = summeY / anzahl;
        if (x != zentren[z].x || y != zentren[z].y) {
          bewegt = true;
        }
        zentren[z].x = x;
        zentren[z].y = y;
      }
    }
    return bewegt;
  }

  /** Wiederholt beide Schritte, bis sich kein Zentrum mehr bewegt. */
  public static int[] kMeans(Punkt[] punkte, Punkt[] zentren) {
    int[] cluster = zuordnen(punkte, zentren);
    while (verschieben(punkte, cluster, zentren)) {
      cluster = zuordnen(punkte, zentren);
    }
    return cluster;
  }
}
