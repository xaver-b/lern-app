public class Stapel {
  private Element oben;

  public void ablegen(char zeichen) {
    oben = new Element(zeichen, oben);
  }

  public char abheben() {
    char z = oben.zeichen;
    oben = oben.darunter;
    return z;
  }

  public boolean istLeer() {
    return oben == null;
  }

  /** Prüft, ob jede Klammer (, [ oder { richtig geschlossen wird. */
  public static boolean klammernOk(String text) {
    Stapel s = new Stapel();
    for (int i = 0; i < text.length(); i++) {
      char c = text.charAt(i);
      if (c == '(' || c == '[' || c == '{') {
        s.ablegen(c);
      } else if (c == ')' || c == ']' || c == '}') {
        if (s.istLeer()) {
          return false;
        }
        char auf = s.abheben();
        if (c == ')' && auf != '(' || c == ']' && auf != '[' || c == '}' && auf != '{') {
          return false;
        }
      }
    }
    return s.istLeer();
  }
}

class Element {
  char zeichen;
  Element darunter;

  Element(char zeichen, Element darunter) {
    this.zeichen = zeichen;
    this.darunter = darunter;
  }
}
