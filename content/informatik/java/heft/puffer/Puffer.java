//# monitor
public class Puffer {
  private int[] plaetze = new int[3];
  private int anzahl = 0;

  public synchronized void ablegen(int ware) throws InterruptedException { //@a0
    while (anzahl == plaetze.length) { //@a1
      wait(); //@a2
    }
    plaetze[anzahl] = ware; //@a3
    anzahl++; //@a4
    notifyAll(); //@a5
  }

  public synchronized int holen() throws InterruptedException { //@h0
    while (anzahl == 0) { //@h1
      wait(); //@h2
    }
    anzahl--; //@h3
    int ware = plaetze[anzahl]; //@h4
    notifyAll(); //@h5
    return ware; //@h6
  }
}
//# ende
