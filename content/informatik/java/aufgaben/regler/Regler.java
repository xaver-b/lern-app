public class Regler {
  private double ein;
  private double aus;
  private boolean heizt = false;

  /** Heizung geht unter "ein" an und erst über "aus" wieder aus. */
  public Regler(double ein, double aus) {
    this.ein = ein;
    this.aus = aus;
  }

  public boolean messen(double temperatur) {
    if (temperatur < ein) {
      heizt = true;
    } else if (temperatur > aus) {
      heizt = false;
    }
    return heizt;
  }
}
