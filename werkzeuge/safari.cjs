// Prüft die gebaute App in WebKitGTK, der Engine hinter Safari. Braucht das Paket webkit2gtk-driver und xvfb.
// Aufruf: xvfb-run -a node werkzeuge/safari.cjs
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const d = spawn('WebKitWebDriver', ['--port=4777'], { env: { ...process.env, WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS: '1', no_proxy: '*', LIBGL_ALWAYS_SOFTWARE: '1' }, stdio: 'inherit' });
const R = async (m, p, b) => (await (await fetch('http://127.0.0.1:4777' + p, { method: m, body: b && JSON.stringify(b) })).json()).value, warte = (ms) => new Promise((f) => setTimeout(f, ms));
(async () => {
  const srv = await require('./server.cjs')(); let schlecht = 0;
  try {
    await warte(1000); const x = await R('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } }), S = '/session/' + x.sessionId;
    const js = (script, ...args) => R('POST', S + '/execute/sync', { script, args }), url = (u) => R('POST', S + '/url', { url: u });
    await url(srv.url); await warte(800);
    const wege = [['listen', 'liste'], ['ki', 'netz'], ['ki', 'inferenz'], ['prozesse', 'puffer'], ['automaten', 'turing'], ['rechner', 'maschine'], ['algorithmen', 'landau']];
    for (const [t, v] of wege) { await js('location.hash=arguments[0]', `#/thema/${t}/praxis/animation/${v}`); await warte(300); const l = await js("return document.querySelector('.vis')?.textContent.length||0"); if (l < 80) { schlecht++; console.log('✗ Animation', v, l); } }
    for (const [t, p, k] of [['listen', 'warteschlange', 'Warteschlange'], ['prozesse', 'puffer', ''], ['ki', 'kmeans', 'KMeans'], ['software', 'inventar', '']]) {
      const o = path.join(__dirname, '../content/informatik/java/aufgaben', p), vor = fs.readdirSync(o).find((f) => f.endsWith('.vorlage')).replace('.vorlage', ''); void k;
      await js("const z=JSON.parse(localStorage.getItem('lern-app-v1')||'{}');z.code={...z.code,[arguments[0]]:arguments[1]};localStorage.setItem('lern-app-v1',JSON.stringify(z))", `${t}:${p}`, fs.readFileSync(path.join(o, vor + '.java'), 'utf8'));
      await url(`${srv.url}?${p}#/thema/${t}/praxis/programmieren/${p}`); await warte(900); await js("document.querySelector('.los').click()"); let r = ''; for (let i = 0; i < 80 && !r; i++) { await warte(500); r = await js("return document.querySelector('.aus')?.innerText||''"); }
      if (!r.startsWith('Alle Tests bestanden')) { schlecht++; console.log('✗', p, r.slice(0, 300) || 'kein Ergebnis'); } else console.log('✓', p);
    }
    await R('DELETE', S);
  } catch (e) { schlecht++; console.log('FEHLER', e); }
  d.kill(); srv.zu(); console.log(schlecht ? schlecht + ' Probleme' : 'WebKit: alles in Ordnung.'); process.exit(schlecht ? 1 : 0);
})();
