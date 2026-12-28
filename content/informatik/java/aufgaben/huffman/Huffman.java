public class Huffman {
  /** Liest Bits und gibt den Text zurück: 0 heißt links, 1 heißt rechts. */
  public static String decodieren(HuffmanKnoten wurzel, String bits) {
    String text = "";
    HuffmanKnoten aktuell = wurzel;
    for (int i = 0; i < bits.length(); i++) {
      if (bits.charAt(i) == '0') {
        aktuell = aktuell.links;
      } else {
        aktuell = aktuell.rechts;
      }
      if (aktuell.istBlatt()) {
        text = text + aktuell.zeichen;
        aktuell = wurzel;
      }
    }
    return text;
  }

  /** Sucht rekursiv das Codewort eines Zeichens, null wenn es fehlt. */
  public static String codewort(HuffmanKnoten k, char gesucht) {
    if (k.istBlatt()) {
      return k.zeichen == gesucht ? "" : null;
    }
    String l = codewort(k.links, gesucht);
    if (l != null) {
      return "0" + l;
    }
    String r = codewort(k.rechts, gesucht);
    if (r != null) {
      return "1" + r;
    }
    return null;
  }
}
