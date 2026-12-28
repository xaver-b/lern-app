public class Test {
  static int lauf(String... programm) {
    return new Registermaschine().ausfuehren(programm);
  }
  public static void main(String[] args) {
    Pruefer.test("loadi 7", 7, () -> lauf("loadi 7", "halt"));
    Pruefer.test("Speichern und addieren", 9, () -> lauf("loadi 5", "store 0", "loadi 4", "add 0", "halt"));
    Pruefer.test("Speichern und laden", 5, () -> lauf("loadi 5", "store 3", "loadi 1", "load 3", "halt"));
    Pruefer.test("jmp überspringt einen Befehl", 1, () -> lauf("loadi 1", "jmp 3", "loadi 2", "halt"));
    // Summe 4 + 3 + 2 + 1: Zelle 0 = n, Zelle 1 = Summe
    Pruefer.test("Schleife mit jeq", 10, () -> lauf("loadi 4", "store 0", "load 0", "jeq 10", "load 1", "add 0",
        "store 1", "load 0", "subi 1", "jmp 1", "load 1", "halt"));
    Pruefer.ende();
  }
}
