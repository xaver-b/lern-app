import java.util.Arrays;

public class Test {
  static Punkt[] punkte() {
    return new Punkt[]{new Punkt(1, 1), new Punkt(2, 1), new Punkt(1, 3), new Punkt(5, 4), new Punkt(6, 5), new Punkt(7, 3)};
  }
  public static void main(String[] args) {
    Pruefer.test("Zuordnen zu (1|1) und (2|1)", "[0, 1, 0, 1, 1, 1]", () ->
        Arrays.toString(KMeans.zuordnen(punkte(), new Punkt[]{new Punkt(1, 1), new Punkt(2, 1)})));
    Pruefer.test("Zentren verschieben", "1.0|2.0 und 5.0|3.25", () -> {
      Punkt[] z = {new Punkt(1, 1), new Punkt(2, 1)};
      KMeans.verschieben(punkte(), new int[]{0, 1, 0, 1, 1, 1}, z);
      return z[0].x + "|" + z[0].y + " und " + z[1].x + "|" + z[1].y;
    });
    Pruefer.test("Ganzer Algorithmus", "[0, 0, 0, 1, 1, 1]", () ->
        Arrays.toString(KMeans.kMeans(punkte(), new Punkt[]{new Punkt(1, 1), new Punkt(2, 1)})));
    Pruefer.test("Leeres Cluster stört nicht", "[0, 0, 0, 0, 0, 0]", () ->
        Arrays.toString(KMeans.kMeans(punkte(), new Punkt[]{new Punkt(3, 3), new Punkt(99, 99)})));
    Pruefer.ende();
  }
}
