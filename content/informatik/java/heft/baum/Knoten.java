public class Knoten extends Baumelement {
  //# verwalten
  private Datenelement inhalt;
  private Baumelement links;
  private Baumelement rechts;

  public Knoten(Datenelement inhalt, Baumelement links, Baumelement rechts) {
    this.inhalt = inhalt;
    this.links = links;
    this.rechts = rechts;
  }

  @Override
  public Baumelement einfuegen(Datenelement neu) {
    if (neu.istKleinerAls(inhalt)) { //@e1
      links = links.einfuegen(neu); //@e2
    } else if (inhalt.istKleinerAls(neu)) { //@e3
      rechts = rechts.einfuegen(neu); //@e4
    }
    return this; //@e5
  }

  @Override
  public Datenelement suchen(String schluessel) {
    if (inhalt.schluesselIstGleich(schluessel)) { //@s1
      return inhalt; //@s2
    }
    if (inhalt.schluesselIstGroesserAls(schluessel)) { //@s3
      return links.suchen(schluessel); //@s4
    }
    return rechts.suchen(schluessel); //@s5
  }
  //# ende

  //# durchlaufen
  public void preorderAusgeben() {
    System.out.println(inhalt.infoGeben()); //@pre1
    links.preorderAusgeben(); //@pre2
    rechts.preorderAusgeben(); //@pre3
  }

  public void inorderAusgeben() {
    links.inorderAusgeben(); //@in1
    System.out.println(inhalt.infoGeben()); //@in2
    rechts.inorderAusgeben(); //@in3
  }

  public void postorderAusgeben() {
    links.postorderAusgeben(); //@post1
    rechts.postorderAusgeben(); //@post2
    System.out.println(inhalt.infoGeben()); //@post3
  }
  //# ende

  //# hoehe
  /** Höhe als Anzahl der Kanten auf dem längsten Pfad nach unten. */
  @Override
  public int hoeheGeben() {
    return 1 + Math.max(links.hoeheGeben(), rechts.hoeheGeben());
  }
  //# ende

  //# anzahl
  @Override
  public int anzahlGeben() {
    return 1 + links.anzahlGeben() + rechts.anzahlGeben();
  }
  //# ende
}
