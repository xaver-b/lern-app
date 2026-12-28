public class Test {
  public static void main(String[] args) {
    // Codes: A = 0, N = 10, S = 110, B = 111
    HuffmanKnoten w = new HuffmanKnoten(new HuffmanKnoten('A'),
        new HuffmanKnoten(new HuffmanKnoten('N'), new HuffmanKnoten(new HuffmanKnoten('S'), new HuffmanKnoten('B'))));
    Pruefer.test("0 ergibt A", "A", () -> Huffman.decodieren(w, "0"));
    Pruefer.test("1110100100110 ergibt BANANAS", "BANANAS", () -> Huffman.decodieren(w, "1110100100110"));
    Pruefer.test("Codewort von A", "0", () -> Huffman.codewort(w, 'A'));
    Pruefer.test("Codewort von S", "110", () -> Huffman.codewort(w, 'S'));
    Pruefer.test("Zeichen X fehlt", null, () -> Huffman.codewort(w, 'X'));
    Pruefer.ende();
  }
}
