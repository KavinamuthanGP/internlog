const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const ts = require('typescript');

function load(file, imports = require) {
  const code = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  const exports = {};
  new Function('require', 'exports', code)(imports, exports);
  return exports;
}

const dates = load('src/utils/activityDates.ts');
for (const zone of ['America/Los_Angeles', 'Asia/Kolkata']) {
  process.env.TZ = zone;
  for (const invalid of ['2026-02-30', '2025-02-29', '2026-13-01']) {
    assert.equal(dates.formatRecordDate(invalid), 'Invalid Date');
    assert.equal(dates.recordSortTime(invalid), -Infinity);
    assert.equal(dates.isInRecentCalendarWeek(invalid, new Date(2026, 2, 3)), false);
  }
  for (const stamp of ['2026-01-01T00:01:00+05:30', '2026-12-31T23:59:00-08:00']) {
    assert.equal(dates.formatRecordDate(stamp), new Date(stamp).toLocaleDateString());
    assert.equal(dates.recordSortTime(stamp), Date.parse(stamp));
  }
  for (const day of ['2024-02-29', '2026-01-01', '2026-03-08', '2026-11-01', '2026-12-31']) {
    for (const hour of ['00:05', '23:55']) {
      const local = new Date(day + 'T' + hour);
      assert.equal(dates.localDateValue(local), day);
      assert.equal(dates.formatRecordDate(day), local.toLocaleDateString());
      assert.equal(dates.isInRecentCalendarWeek(day, local), true);
    }
  }
}

const storage = load('src/utils/storage.ts');
const values = new Map();
global.localStorage = {
  getItem: key => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
  removeItem: key => values.delete(key)
};
for (const [valid, record] of [
  [storage.isSkill, { name: 'SQL', category: 'Database', date: '2026-12-13', notes: '', timeSpent: 2, proficiency: 3 }],
  [storage.isInternship, { company: 'Acme', role: 'Intern', location: 'Remote', applicationDate: '2026-12-13', status: 'Applied', notes: '' }]
]) {
  for (const source of ['current', 'legacy']) {
    values.clear();
    const raw = JSON.stringify(['dup', 'unique', 'dup'].map(id => ({ ...record, id })));
    values.set(source, raw);
    const state = storage.readStoredList('current', 'legacy', valid);
    assert.deepEqual(state.records.map(r => r.id), ['unique']);
    assert.equal(state.writable, false);
    storage.persistStoredList('current', [], state);
    assert.deepEqual([...values], [[source, raw]]);
  }
}
console.log('Calendar boundaries and protected duplicate collections passed.');
