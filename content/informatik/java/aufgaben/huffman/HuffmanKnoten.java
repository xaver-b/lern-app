public class HuffmanKnoten {
  public char zeichen;
  public HuffmanKnoten links;
  public HuffmanKnoten rechts;

  /** Blatt mit einem Zeichen. */
  public HuffmanKnoten(char zeichen) {
    this.zeichen = zeichen;
  }

  /** Innerer Knoten mit zwei Nachfolgern. */
  public HuffmanKnoten(HuffmanKnoten links, HuffmanKnoten rechts) {
    this.links = links;
    this.rechts = rechts;
  }

  public boolean istBlatt() {
    return links == null;
  }
}
