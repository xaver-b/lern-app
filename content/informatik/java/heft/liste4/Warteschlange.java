//# warteschlange
public class Warteschlange {
  private Liste liste = new Liste();

  public void einfuegen(Datenelement neu) { // englisch: enqueue
    liste.hintenEinfuegen(neu);
  }

  public Datenelement entfernen() { // englisch: dequeue
    return liste.vorneEntfernen();
  }
}
//# ende
