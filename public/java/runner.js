// Läuft als Worker: übersetzt Java mit javac und TeaVM und führt es aus.
// Endlosschleifen beendet die Seite, indem sie den Worker stoppt.
import { load } from './compiler.wasm-runtime.js';
const bin = async (p) => { const r = await fetch(p); if (!r.ok) throw new Error(p + ' fehlt'); return new Int8Array(await r.arrayBuffer()); };
let lib, sdk, klassen;
const bereit = (async () => {
  [lib, sdk, klassen] = await Promise.all([load('./compiler.wasm').then((m) => m.exports), bin('compile-classlib-teavm.bin'), bin('runtime-classlib-teavm.bin')]);
  postMessage({ typ: 'bereit' });
})();
bereit.catch((e) => postMessage({ typ: 'kaputt', text: String(e && e.message || e) }));
onmessage = async (e) => {
  await bereit;
  const { quellen, start, id } = e.data, r = { typ: 'ergebnis', id, diag: [], aus: '' };
  const c = lib.createCompiler();
  c.onDiagnostic((d) => r.diag.push({ art: d.type, schwere: d.severity, datei: d.fileName, zeile: d.lineNumber, text: d.message }));
  c.setSdk(sdk); c.setTeaVMClasslib(klassen);
  for (const [n, q] of Object.entries(quellen)) c.addSourceFile(n, q);
  c.addSourceFile('StartIntern.java', `public class StartIntern { public static void main(String[] a) { try { ${start}.main(a); } catch (Throwable t) { System.out.println("\\u0001" + t.getClass().getName()); } System.out.println("\\u0002"); } }`);
  let fertig; const ende = new Promise((f) => (fertig = f));
  try {
    if (!c.compile()) r.status = 'uebersetzung';
    else if (!(await c.generateWebAssembly({ outputName: 'app', mainClass: 'StartIntern' }))) r.status = 'uebersetzung';
    else {
      const wasm = c.getWebAssemblyOutputFile('app.wasm');
      postMessage({ typ: 'laeuft', id });
      let laenge = 0;
      const app = await load(wasm, { installImports(o) {
        o.teavmConsole.putcharStdout = (x) => { if (x === 2) fertig(); else if (++laenge < 100000) r.aus += String.fromCharCode(x); };
        o.teavmConsole.putcharStderr = () => {};
      } });
      app.exports.main([]);
      await ende;
      r.status = 'ok';
      const m = r.aus.match(/\u0001(.*)/); if (m) { r.status = 'ausnahme'; r.ausnahme = m[1].trim(); r.aus = r.aus.replace(/\u0001.*\n?/, ''); }
    }
  } catch (x) {
    const t = String((x && x.message) || x); r.status = 'ausnahme'; r.ausnahme = /call stack|recursion/i.test(t) ? 'java.lang.StackOverflowError' : t;
  }
  r.aus = r.aus.trimEnd();
  postMessage(r);
};
