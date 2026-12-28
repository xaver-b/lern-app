//# fenster
import java.awt.FlowLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JTextField;

public class Geraetefenster {
  private Geraeteliste liste = new Geraeteliste();
  private JTextField eingabe = new JTextField(15);
  private JLabel meldung = new JLabel("Noch keine Geräte");

  public Geraetefenster() {
    JFrame fenster = new JFrame("Inventar");
    fenster.setLayout(new FlowLayout());
    JButton knopf = new JButton("Gerät speichern");
    knopf.addActionListener(ereignis -> speichern());
    fenster.add(new JLabel("Name des Geräts:"));
    fenster.add(eingabe);
    fenster.add(knopf);
    fenster.add(meldung);
    fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    fenster.setSize(420, 130);
    fenster.setVisible(true);
  }

  private void speichern() {
    String name = eingabe.getText().trim();
    if (liste.hinzufuegen(name)) {
      meldung.setText(name + " gespeichert, insgesamt " + liste.anzahlGeben());
      eingabe.setText("");
    } else {
      meldung.setText("Bitte einen neuen, nicht leeren Namen eingeben.");
    }
  }

  public static void main(String[] args) {
    new Geraetefenster();
  }
}
//# ende
