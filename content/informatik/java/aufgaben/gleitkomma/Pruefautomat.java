public class Pruefautomat {
  private int zustand;

  private boolean istZiffer(char c) {
    return c >= '0' && c <= '9';
  }

  private void schalten(char c) {
    switch (zustand) {
      case 0: // Start
        if (c == '-') zustand = 1;
        else if (istZiffer(c)) zustand = 2;
        else zustand = 5;
        break;
      case 1: // nach dem Minuszeichen
        if (istZiffer(c)) zustand = 2;
        else zustand = 5;
        break;
      case 2: // Ziffern vor dem Komma
        if (c == ',') zustand = 3;
        else if (!istZiffer(c)) zustand = 5;
        break;
      case 3: // direkt nach dem Komma
        if (istZiffer(c)) zustand = 4;
        else zustand = 5;
        break;
      case 4: // Ziffern nach dem Komma
        if (!istZiffer(c)) zustand = 5;
        break;
      default: // Fangzustand
        break;
    }
  }

  public boolean pruefen(String wort) {
    zustand = 0;
    for (int i = 0; i < wort.length(); i++) {
      schalten(wort.charAt(i));
    }
    return zustand == 4;
  }
}
