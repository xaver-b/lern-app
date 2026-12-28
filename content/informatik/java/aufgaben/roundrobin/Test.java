public class Test {
  public static void main(String[] args) {
    String[] n = {"A", "B", "C"};
    Pruefer.test("Zeitscheibe 2", "AABBCAABA", () -> Scheduler.roundRobin(n, new int[]{5, 3, 1}, 2));
    Pruefer.test("Zeitscheibe 1", "ABCABABAA", () -> Scheduler.roundRobin(n, new int[]{5, 3, 1}, 1));
    Pruefer.test("Sehr lange Zeitscheibe", "AAAAABBBC", () -> Scheduler.roundRobin(n, new int[]{5, 3, 1}, 99));
    Pruefer.test("Mittlere Wartezeit 6, 2, 1", "4.666666666666667", () -> "" + Scheduler.mittlereWartezeit(new int[]{6, 2, 1}));
    Pruefer.test("Mittlere Wartezeit 1, 2, 6", "1.3333333333333333", () -> "" + Scheduler.mittlereWartezeit(new int[]{1, 2, 6}));
    Pruefer.ende();
  }
}
