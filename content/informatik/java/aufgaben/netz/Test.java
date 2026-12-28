import java.util.Arrays;

public class Test {
  public static void main(String[] args) {
    double[][] v = {{0.5, 1}, {1, -1}};
    double[][] a = {{1, 2}};
    Pruefer.test("Verdeckte Schicht für (2, 1)", "[2.0, 1.0]", () -> Arrays.toString(Netz.schicht(v, new double[]{2, 1})));
    Pruefer.test("Ganzes Netz für (2, 1)", "[4.0]", () -> Arrays.toString(Netz.forward(new double[][][]{v, a}, new double[]{2, 1})));
    Pruefer.test("Ganzes Netz für (0, 3)", "[-3.0]", () -> Arrays.toString(Netz.forward(new double[][][]{v, a}, new double[]{0, 3})));
    Pruefer.test("Kosten (4, 1) gegen (3, 3)", true, () -> Netz.kosten(new double[]{4, 1}, new double[]{3, 3}) == 5);
    Pruefer.ende();
  }
}
