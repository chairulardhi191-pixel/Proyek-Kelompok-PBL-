const fs = require('node:fs');
const path = require('node:path');
const reports = path.resolve('reports');
fs.mkdirSync(reports, {recursive: true});
function read(name) {
  try { return JSON.parse(fs.readFileSync(path.join(reports, name), 'utf8')); }
  catch { return null; }
}
const ui = read('ui.json');
const api = read('api.json');
const specs = [];
function visit(suite) {
  for (const spec of suite.specs || []) specs.push(spec);
  for (const child of suite.suites || []) visit(child);
}
for (const suite of ui?.suites || []) visit(suite);
let uiPass = 0, uiFail = 0, uiSkip = 0;
const lines = ['# Test Summary Report — Kelompok 5', '', 'Waktu pembuatan: ' + new Date().toISOString(), '',
  '## UI (Playwright)', ''];
if (!ui) lines.push('Belum dijalankan / bukti tidak tersedia.');
else {
  lines.push('| Kasus | Status |', '|---|---|');
  for (const spec of specs) {
    const states = spec.tests.map(t => t.status);
    const status = states.some(s => ['unexpected','flaky'].includes(s)) ? 'FAIL' : states.every(s => s === 'expected') ? 'PASS' : 'SKIP';
    if (status === 'PASS') uiPass++; else if (status === 'FAIL') uiFail++; else uiSkip++;
    lines.push('| '+spec.title+' | '+status+' |');
  }
  lines.push('', 'PASS: '+uiPass+', FAIL: '+uiFail+', SKIP: '+uiSkip+'.');
}
lines.push('', '## API (Newman)', '');
if (!api) lines.push('Belum dijalankan / bukti tidak tersedia.');
else {
  const s=api.run.stats;
  lines.push('Requests: '+s.requests.total+', gagal: '+s.requests.failed+'.',
    'Assertions: '+s.assertions.total+', gagal: '+s.assertions.failed+'.', '',
    '| Request | HTTP | Status |', '|---|---|---|');
  for (const e of api.run.executions || []) {
    const assertions = e.assertions || [];
    const failed = e.requestError || !e.response || assertions.some(a=>a.error);
    const state = failed ? 'FAIL' : assertions.length && assertions.every(a=>!a.skipped) ? 'PASS' : 'SKIP';
    lines.push('| '+e.item.name+' | '+(e.response?.code ?? '-')+' | '+state+' |');
  }
  lines.push('', 'Kegagalan Newman: '+api.run.failures.length+'.');
}
const executions = api?.run?.executions || [];
const passed = ui && api && uiPass === 6 && uiFail === 0 && uiSkip === 0 && !ui.errors?.length
  && executions.length === 8 && api.run.stats.requests.failed === 0 && api.run.stats.assertions.failed === 0
  && api.run.failures.length === 0 && executions.every(e => e.response && !e.requestError && e.assertions?.length && e.assertions.every(a=>!a.error && !a.skipped));
lines.push('', '## Kesimpulan', '', passed ? 'Kriteria otomatis terpenuhi pada run ini. Tinjau bukti dan temuan sebelum menyatakan proyek selesai.' : 'Kriteria kelulusan belum terpenuhi atau bukti belum lengkap. Periksa log, cakupan, dan status pengujian.');
fs.writeFileSync(path.join(reports, 'summary.md'), lines.join('\n')+'\n');
console.log(lines.join('\n'));
