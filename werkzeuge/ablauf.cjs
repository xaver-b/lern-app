// Klickt die Lernabläufe durch: Quiz, Wiederholung, Karten, Kurztest, Suche, Sichern und Laden, Abiturprüfung.
// Aufruf: node werkzeuge/ablauf.cjs (nach npm run build)
const { chromium } = require('playwright'), fs = require('fs'), assert = require('assert');
(async () => {
  const srv = await require('./server.cjs')(), b = await chromium.launch(); let schlecht = 0;
  const neu = async () => { const c = await b.newContext({ acceptDownloads: true, viewport: { width: 390, height: 844 } }), s = await c.newPage(); s.setDefaultTimeout(5000); s.on('pageerror', (e) => { schlecht++; console.log('✗ Seitenfehler', e.message); }); s.on('dialog', (d) => d.accept()); await s.goto(srv.url); await s.waitForSelector('.thema'); return s; };
  const geh = async (s, h) => { await s.evaluate((x) => { location.hash = x; }, h); await s.waitForTimeout(150); };
  const stand = (s) => s.evaluate(() => JSON.parse(localStorage.getItem('lern-app-v1') || '{}'));
  const teil = async (n, f) => { try { await f(); console.log('✓', n); } catch (e) { schlecht++; console.log('✗', n, String(e.message).slice(0, 400)); } };
  // Beantwortet die sichtbare Frage irgendwie.
  const antworte = async (s) => {
    if (await s.locator('.eingabe').count()) { await s.fill('.eingabe input', 'xyz'); return s.click('.eingabe button'); }
    // Erst nachsehen, dann klicken: Im Kurztest steht nach der Antwort sofort die nächste Frage da.
    const p = await s.locator('.antwort .pruef').count(), w = await s.locator('.antwort .wahl').count();
    if (w) await s.locator('.antwort .wahl').first().click();
    if (p) await s.click('.antwort .pruef');
  };
  const s = await neu();
  await teil('Quiz, Falsches kommt wieder', async () => {
    await geh(s, '#/lernen/quiz/rekursion'); let n = 0, falsch = 0;
    while (!(await s.locator('h1:text("Geschafft")').count())) {
      assert(n++ < 400, 'Quiz endet nicht'); 
      if (n > 25) break; // Falsche Fragen kommen immer wieder, 25 Antworten reichen
      await antworte(s); await s.waitForSelector('.rueck .kasten'); if (await s.locator('.k-falsch').count()) falsch++; await s.click('footer button');
    }
    const z = await stand(s), f = Object.values(z.lern).filter((l) => l.falsch); assert(falsch && f.length, 'keine falsche Antwort erfasst'); 
    await geh(s, '#/start'); assert(await s.locator('.hinweis').count(), 'Startseite zeigt fällige Fragen nicht');
    await geh(s, '#/lernen/faellig/alle'); assert(await s.locator('.frage').count(), 'Wiederholen zeigt keine Frage');
  });
  await teil('Karten', async () => { await geh(s, '#/lernen/karten/listen'); let n = 0; while (await s.locator('.karte').count()) { assert(n++ < 60); await s.click('footer .breit'); await s.click('[data-ok="1"]'); } assert(n >= 10, n + ' Karten'); assert(await s.locator('h1:text("Geschafft")').count()); });
  for (const [wo, von] of [['prozesse', 10], ['informatik~13-1', 20], ['informatik', 20]]) await teil('Kurztest ' + wo, async () => {
    await geh(s, '#/lernen/test/' + wo); let n = 0; while (await s.locator('.frage').count()) { assert(n++ < 40); await antworte(s); await s.waitForTimeout(20); }
    assert.equal(n, von); assert(await s.locator('h1:text("Kurztest ausgewertet")').count()); const t = (await stand(s)).tests.at(-1); assert.equal(t.von, von);
  });
  await teil('Suche und Glossar', async () => { await geh(s, '#/suche'); await s.fill('.suchfeld', 'verklemmung'); await s.waitForTimeout(100); assert(await s.locator('.treffer li').count() > 2); await geh(s, '#/glossar'); const a = await s.locator('.glossar>div:visible').count(); await s.fill('.suchfeld', 'stapel'); const c = await s.locator('.glossar>div:visible').count(); assert(c > 0 && c < a); });
  await teil('Sichern, laden auf zweitem Gerät, falsche Datei', async () => {
    await geh(s, '#/mehr'); if (!(await s.locator('#sich').count())) await geh(s, '#/einstellungen'); const [d] = await Promise.all([s.waitForEvent('download'), s.click('#sich')]), p = await d.path(), x = await neu();
    await geh(x, '#/mehr'); if (!(await x.locator('#sich').count())) await geh(x, '#/einstellungen');
    await x.setInputFiles('input[type=file]', { name: 'a.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') }); await x.waitForSelector('#meld:has-text("passt nicht")');
    await x.setInputFiles('input[type=file]', { name: 'b.json', mimeType: 'application/json', buffer: fs.readFileSync(p) }); await x.waitForSelector('#meld:has-text("geladen")');
    assert.deepEqual((await stand(x)).lern, (await stand(s)).lern); await x.reload(); assert(Object.keys((await stand(x)).lern).length > 10);
    for (const f of ['dunkel', 'hell']) { await geh(x, '#/start'); await geh(x, '#/mehr'); if (!(await x.locator('[data-f]').count())) await geh(x, '#/einstellungen'); await x.click(`[data-f=${f}]`); assert.equal((await stand(x)).hell, f); }
    await x.click('#weg'); assert.equal(Object.keys((await stand(x)).lern).length, 0);
  });
  await teil('Abiturprüfung', async () => {
    await geh(s, '#/abitur'); await s.click('[data-s]'); assert.equal(await s.locator('.abi').count(), 4); assert.equal(await s.locator('.loesung').count(), 0, 'Lösung zu früh sichtbar'); assert.match(await s.textContent('.uhr'), /5:00|4:59/);
    await s.click('.pause'); assert.equal(await s.locator('.abi').count(), 0); await s.reload(); await s.waitForSelector('.pause'); await s.click('.pause'); assert.equal(await s.locator('.abi').count(), 4);
    await s.click('.ab'); const w = s.locator('dialog input'); await w.nth(0).check(); await w.nth(1).check(); assert(await s.locator('dialog .knopf').first().isDisabled()); await w.nth(3).check(); await s.locator('dialog .knopf').first().click();
    assert.equal(await s.locator('.abi').count(), 3); const e = s.locator('.be-ein input'); let max = 0; for (let i = 0; i < await e.count(); i++) { max += +(await e.nth(i).getAttribute('max')); await e.nth(i).fill('99'); }
    assert.equal(max, 120, 'Summe BE'); assert.match(await s.locator('.ergebnis').first().textContent(), /^120 von 120 BE, 15 /); await s.click('text=Ergebnis speichern'); assert.equal((await stand(s)).abi.at(-1).punkte, 120);
  });
  await b.close(); srv.zu(); console.log(schlecht ? schlecht + ' Probleme' : 'Abläufe: alles in Ordnung.'); process.exit(schlecht ? 1 : 0);
})();
