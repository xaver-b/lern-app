//# datenelement
public interface Datenelement {
  boolean schluesselIstGleich(String schluessel);
  boolean schluesselIstGroesserAls(String schluessel);
  boolean istKleinerAls(Datenelement anderes);
  String infoGeben();
}
//# ende
