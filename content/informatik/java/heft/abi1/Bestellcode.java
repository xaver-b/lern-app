//# code
public class Bestellcode {
  private int zustand;

  private void schalten(char c) {
    switch (zustand) {
      case 0:
        if (c == 'L') zustand = 1;
        else zustand = 4;
        break;
      case 1:
        if (c == '1' || c == '2') zustand = 2;
        else zustand = 4;
        break;
      case 2:
        if (c == 'X') zustand = 3;
        else if (c != '1' && c != '2') zustand = 4;
        break;
      default:
        zustand = 4; // nach X darf nichts mehr kommen, 4 ist der Fangzustand
        break;
    }
  }

  public boolean pruefen(String wort) {
    zustand = 0;
    for (int i = 0; i < wort.length(); i++) {
      schalten(wort.charAt(i));
    }
    return zustand == 2 || zustand == 3;
  }
}
//# ende
