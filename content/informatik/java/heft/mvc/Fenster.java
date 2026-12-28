//# view
import java.awt.FlowLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;

// View: zeigt den Zustand an und ist Beobachter des Models
public class Fenster implements Beobachter {
  private JLabel anzeige = new JLabel("0 Besucher");
  private JButton knopf = new JButton("Besucher zählen");

  public Fenster() {
    JFrame fenster = new JFrame("Einlass");
    fenster.setLayout(new FlowLayout());
    fenster.add(anzeige);
    fenster.add(knopf);
    fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    fenster.setSize(300, 100);
    fenster.setVisible(true);
  }

  public JButton knopfGeben() {
    return knopf;
  }

  @Override
  public void aktualisieren(int neuerStand) {
    anzeige.setText(neuerStand + " Besucher"); //@v1
  }
}
//# ende
