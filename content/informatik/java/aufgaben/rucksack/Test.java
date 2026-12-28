public class Test {
  public static void main(String[] args) {
    int[] g = {6, 5, 5}, w = {30, 20, 19};
    int[] g2 = {2, 3, 4, 5}, w2 = {9, 12, 18, 20};
    Pruefer.test("Brute-Force, Platz 10", 39, () -> Rucksack.besterWert(g, w, 0, 10));
    Pruefer.test("Greedy, Platz 10 (nicht optimal)", 30, () -> Rucksack.greedy(g, w, 10));
    Pruefer.test("Brute-Force, Platz 9", 39, () -> Rucksack.besterWert(g2, w2, 0, 9));
    Pruefer.test("Greedy, Platz 9 (hier optimal)", 39, () -> Rucksack.greedy(g2, w2, 9));
    Pruefer.test("Nichts passt hinein", 0, () -> Rucksack.besterWert(g, w, 0, 4));
    Pruefer.ende();
  }
}
