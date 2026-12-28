public class Registermaschine {
  private int akku = 0;
  private int zaehler = 0;
  private int[] speicher = new int[16];

  public int ausfuehren(String[] programm) {
    boolean laeuft = true;
    while (laeuft) {
      // Holen und Befehlszähler erhöhen
      String[] teile = programm[zaehler].split(" ");
      zaehler++;
      // Decodieren und Ausführen
      String befehl = teile[0];
      int x = 0;
      if (teile.length > 1) {
        x = Integer.parseInt(teile[1]);
      }
      if (befehl.equals("loadi")) {
        akku = x;
      } else if (befehl.equals("load")) {
        akku = speicher[x];
      } else if (befehl.equals("store")) {
        speicher[x] = akku;
      } else if (befehl.equals("add")) {
        akku = akku + speicher[x];
      } else if (befehl.equals("subi")) {
        akku = akku - x;
      } else if (befehl.equals("jmp")) {
        zaehler = x;
      } else if (befehl.equals("jeq")) {
        if (akku == 0) {
          zaehler = x;
        }
      } else if (befehl.equals("halt")) {
        laeuft = false;
      }
    }
    return akku;
  }
}
