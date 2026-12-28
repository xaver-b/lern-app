public class Addierer {
  static boolean nand(boolean a, boolean b) {
    return !(a && b);
  }

  static boolean nicht(boolean a) {
    return nand(a, a);
  }

  static boolean und(boolean a, boolean b) {
    return nicht(nand(a, b));
  }

  static boolean oder(boolean a, boolean b) {
    return nand(nicht(a), nicht(b));
  }

  static boolean xoder(boolean a, boolean b) {
    return oder(und(a, nicht(b)), und(nicht(a), b));
  }

  public static boolean summe(boolean a, boolean b, boolean uebertrag) {
    return xoder(xoder(a, b), uebertrag);
  }

  public static boolean uebertragAus(boolean a, boolean b, boolean uebertrag) {
    return oder(und(a, b), und(uebertrag, xoder(a, b)));
  }
}
