public class Regel {
  public String zustand;
  public char liest;
  public char schreibt;
  public int bewegung; // -1 links, 0 stehen bleiben, 1 rechts
  public String neu;

  public Regel(String zustand, char liest, char schreibt, int bewegung, String neu) {
    this.zustand = zustand;
    this.liest = liest;
    this.schreibt = schreibt;
    this.bewegung = bewegung;
    this.neu = neu;
  }
}
