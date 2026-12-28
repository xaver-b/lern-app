// Klickt die gebaute App im Browser durch. Aufruf: node werkzeuge/browser.cjs seiten 1/2 | java 1/3 | offline
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), yaml = require('js-yaml');
const C = path.join(__dirname, '..', 'content'), y = (p) => yaml.load(fs.readFileSync(path.join(C, p), 'utf8'));
const themen = y('faecher.yaml').faecher.flatMap((f) => f.halbjahre.flatMap((h) => h.themen.map((id) => ({ id, fach: f.id, ...y(`${f.id}/${id}.yaml`) }))));
(async () => {
  const [art = 'seiten', teil = '1/1'] = process.argv.slice(2), srv = await require('./server.cjs')(), b = await chromium.launch(); let schlecht = 0;
  const F = (t) => { schlecht++; console.log('✗ ' + t); };
  const kontext = async (o = {}) => { const k = await b.newContext({ viewport: { width: 390, height: 844 }, ...o }), s = await k.newPage(); let wo = ''; s.wo = (x) => (wo = x); s.on('pageerror', (e) => F(`${wo}: ${e.message}`)); s.on('console', (m) => m.type() === 'error' && F(`${wo}: ${m.text()}`)); return s; };
  if (art === 'seiten') {
    let n = 0; const [ti, tm] = teil.split('/').map(Number), dran = themen.filter((_, k) => k % tm === ti - 1);
    await Promise.all([{ width: 390, height: 844 }, { width: 1280, height: 850 }].map(async (viewport) => {
      const s = await kontext({ viewport }); await s.goto(srv.url);
      const geh = async (r) => { s.wo(r); await s.evaluate((x) => (location.hash = x), r); await s.waitForTimeout(25); n++; const zu = await s.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (zu > 1) F(`${r}: ${zu}px zu breit bei ${viewport.width}`); };
      for (const r of [...y('faecher.yaml').faecher.flatMap((f) => ['', '/ueben', '/abitur', '/glossar'].map((x) => `#/fach/${f.id}${x}`)), '#/', '#/ueben', '#/abitur', '#/suche', '#/glossar', '#/einstellungen', '#/mehr']) await geh(r);
      for (const t of dran) {
        for (const r of ['theorie/heft', 'theorie/karten', 'theorie/quiz', 'praxis/aufgaben', 'praxis/programmieren']) await geh(`#/thema/${t.id}/${r}`);
        if (await s.locator('.katex-error').count()) F(t.id + ': Formel kaputt');
        for (const v of t.vis ?? []) {
          await geh(`#/thema/${t.id}/praxis/animation/${v.id}`); await s.waitForSelector('.vis > *'); const vor = s.locator('.v-steuer [data-a=vor]');
          for (let i = 0; i < 4 && (await vor.count()) && (await vor.isEnabled()); i++) await vor.click();
          const ende = s.locator('.v-steuer [data-a=ende]'); if ((await ende.count()) && (await ende.isEnabled())) await ende.click();
          const zu = await s.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (zu > 1) F(`Animation ${v.id}: ${zu}px zu breit bei ${viewport.width}`);
          if (/geht so noch nicht/.test((await s.locator('.v-text').first().textContent().catch(() => '')) ?? '')) F(`Animation ${v.id}: Startwerte gehen nicht`);
        }
        for (const a of ['karten', 'quiz', 'test']) { await geh(`#/lernen/${a}/${t.id}`); if ((await s.locator('main').textContent()).trim().length < 20) F(`${a} ${t.id}: leer`); }
      }
    }));
    console.log(n + ' Seiten geöffnet');
  }
  if (art === 'java') {
    const [i, m] = teil.split('/').map(Number), alle = themen.flatMap((t) => (t.programme ?? []).map((p) => ({ t, p }))).filter((_, k) => k % m === i - 1), s = await kontext(); s.setDefaultTimeout(60000); await s.goto(srv.url);
    for (const { t, p } of alle) {
      const D = path.join(C, t.fach, 'java', 'aufgaben', p.id), r = `#/thema/${t.id}/praxis/programmieren/${p.id}`; s.wo(p.id);
      const lauf = async (code) => { await s.evaluate(([k, c]) => { const z = JSON.parse(localStorage.getItem('lern-app-v1') || '{}'); z.code = { ...z.code, [k]: c }; localStorage.setItem('lern-app-v1', JSON.stringify(z)); }, [`${t.id}:${p.id}`, code]); await s.goto(srv.url + '?x=' + Math.random() + r); const a = Date.now(); await s.click('.los'); await s.waitForSelector('.aus > *'); return [(await s.locator('.aus').innerText()).trim(), Date.now() - a]; };
      const [gut, ms] = await lauf(fs.readFileSync(path.join(D, p.datei + '.java'), 'utf8')); if (!gut.startsWith('Alle Tests bestanden')) F(`${p.id}: Musterlösung fällt durch\n${gut.slice(0, 500)}`);
      const [vor] = await lauf(fs.readFileSync(path.join(D, p.datei + '.vorlage'), 'utf8')); if (/Alle Tests bestanden/.test(vor) || !/✗|Abgebrochen|schiefgegangen/.test(vor)) F(`${p.id}: Vorlage: ${vor.slice(0, 300)}`);
      console.log(`${p.id} ${ms} ms`);
    }
  }
  if (art === 'offline') {
    const s = await kontext(); s.wo('offline'); s.setDefaultTimeout(60000); await s.goto(srv.url); await s.evaluate(() => navigator.serviceWorker.ready); await s.waitForTimeout(2500); srv.zu(); await s.context().setOffline(true);
    await s.goto(srv.url + '#/thema/rekursion/praxis/animation'); await s.reload(); await s.waitForSelector('.v-code'); await s.evaluate(() => (location.hash = '#/thema/rekursion/praxis/programmieren')); await s.click('.los'); await s.waitForSelector('.aus > *'); const t = await s.locator('.aus').innerText(); if (!/✗|✓/.test(t)) F('Java offline: ' + t); else console.log('Offline: App, Animation und Java laufen');
  }
  await b.close(); srv.zu(); console.log(schlecht ? schlecht + ' Probleme' : 'Alles in Ordnung.'); process.exit(schlecht ? 1 : 0);
})();
