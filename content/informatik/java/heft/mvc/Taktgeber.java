import javax.swing.Timer;

public class Taktgeber {
  public static void starten(Zaehler model) {
    //# takt
    new Timer(1000, ereignis -> model.erhoehen()).start();
    //# ende
  }
}
