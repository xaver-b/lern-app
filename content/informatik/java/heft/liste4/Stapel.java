//# stapel
public class Stapel {
  private Liste liste = new Liste();

  public void ablegen(Datenelement neu) { // englisch: push
    liste.vorneEinfuegen(neu);
  }

  public Datenelement abheben() { // englisch: pop
    return liste.vorneEntfernen();
  }
}
//# ende
