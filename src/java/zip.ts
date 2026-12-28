// Kleines ZIP ohne Kompression, damit die Java-Dateien als ein Paket herunterladbar sind.
const T = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = (b: Uint8Array) => { let c = ~0; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function zip(dateien: Record<string, string>): Blob {
  const teile: Uint8Array[] = [], zentral: Uint8Array[] = []; let pos = 0;
  const kopf = (n: number, felder: [number, number, number][]) => { const v = new DataView(new ArrayBuffer(n)); felder.forEach(([o, g, w]) => (g === 4 ? v.setUint32(o, w, true) : v.setUint16(o, w, true))); return new Uint8Array(v.buffer); };
  for (const [name, text] of Object.entries(dateien)) {
    const n = new TextEncoder().encode(name), d = new TextEncoder().encode(text), c = crc(d);
    const l = kopf(30, [[0, 4, 0x04034b50], [4, 2, 20], [6, 2, 0x800], [12, 2, 0x5c21], [14, 4, c], [18, 4, d.length], [22, 4, d.length], [26, 2, n.length]]);
    zentral.push(kopf(46, [[0, 4, 0x02014b50], [4, 2, 20], [6, 2, 20], [8, 2, 0x800], [14, 2, 0x5c21], [16, 4, c], [20, 4, d.length], [24, 4, d.length], [28, 2, n.length], [42, 4, pos]]), n);
    teile.push(l, n, d); pos += 30 + n.length + d.length;
  }
  const zl = zentral.reduce((s, x) => s + x.length, 0), a = Object.keys(dateien).length;
  return new Blob([...teile, ...zentral, kopf(22, [[0, 4, 0x06054b50], [8, 2, a], [10, 2, a], [12, 4, zl], [16, 4, pos]])] as BlobPart[], { type: 'application/zip' });
}
