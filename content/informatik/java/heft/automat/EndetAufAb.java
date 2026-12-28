//# automat
public class EndetAufAb {
  private int zustand;

  private void schalten(char zeichen) {
    switch (zustand) {
      case 0:
        if (zeichen == 'a') zustand = 1;
        else if (zeichen == 'b') zustand = 0;
        else zustand = 3;
        break;
      case 1:
        if (zeichen == 'a') zustand = 1;
        else if (zeichen == 'b') zustand = 2;
        else zustand = 3;
        break;
      case 2:
        if (zeichen == 'a') zustand = 1;
        else if (zeichen == 'b') zustand = 0;
        else zustand = 3;
        break;
      default:
        break; // Fangzustand 3 wird nie mehr verlassen
    }
  }

  public boolean pruefen(String wort) {
    zustand = 0;
    for (int i = 0; i < wort.length(); i++) {
      schalten(wort.charAt(i));
    }
    return zustand == 2;
  }
}
//# ende
