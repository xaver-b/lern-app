//# controller
// Controller: verbindet Eingaben mit dem Model
public class Steuerung {
  public Steuerung(Zaehler model, Fenster view) {
    model.anmelden(view); //@c1
    view.knopfGeben().addActionListener(ereignis -> model.erhoehen()); //@c2
  }

  public static void main(String[] args) {
    new Steuerung(new Zaehler(), new Fenster());
  }
}
//# ende
