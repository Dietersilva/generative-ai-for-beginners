// decode every clip of commentary packs in Chromium. usage: node decodecheck.js pack.mp3 ...
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('about:blank'); let bad = 0, n = 0;
  for (const f of process.argv.slice(2)) {
    const buf = fs.readFileSync(f), hl = buf.readUInt32LE(0), items = JSON.parse(buf.slice(4, 4 + hl).toString()), body = buf.slice(4 + hl);
    const res = await p.evaluate(async ({b64, items}) => { const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); const ctx = new OfflineAudioContext(1, 22050, 22050); let ok = 0, fail = 0, secs = 0;
      for (const it of items) { if (it.len == null) continue; try { const ab = bin.slice(it.off, it.off + it.len).buffer; const a = await ctx.decodeAudioData(ab); secs += a.duration; if (a.duration > 0.2) ok++; else fail++; } catch (e) { fail++; } }
      return {ok, fail, secs}; }, {b64: body.toString('base64'), items});
    n += res.ok; bad += res.fail; console.log(f, res.ok, 'ok', res.fail, 'failed', Math.round(res.secs), 's'); }
  console.log('TOTAL', n, 'ok', bad, 'failed'); await b.close(); })();
