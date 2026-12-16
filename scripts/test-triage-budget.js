// Zero-dependency test for triage's Budget Portal review (#449): the
// non-blocking notes triage-pr.js adds when a pull request adds or changes a
// row in BUDGET.md. Same shape as the other test-*.js scripts: plain Node +
// built-in `assert`. Run with:
//
//   node scripts/test-triage-budget.js
//
// It exits non-zero on any failure.

const assert = require('assert');
const { triageBudget } = require('./triage-pr.js');

let failures = 0;
function test(name, fn) {
    try {
        fn();
        console.log(`  ✓ ${name}`);
    } catch (err) {
        failures++;
        console.error(`  ✗ ${name}\n    ${err.message}`);
    }
}

function row(name) {
    return `| ${name} | [budget.example.org](https://budget.example.org) | 🏛️ Standalone | - | [@someone](https://github.com/someone) |`;
}

function budget(...names) {
    return [
        '# Budget',
        '',
        '<!-- SYNC_BUDGET_TABLE_START -->',
        '',
        '| LGU | Portal | Type | Repository | Maintainer/s |',
        '|---|---|---|---|---|',
        ...names.map(row),
        '<!-- SYNC_BUDGET_TABLE_END -->',
        '',
    ].join('\n');
}

const BASE = budget('Albay Province', 'Calauan, Laguna', 'Taal, Batangas');

console.log('triage budget');

test('a valid row in order gets no notes', () => {
    assert.deepStrictEqual(triageBudget(BASE, budget('Albay Province', 'Bagac, Bataan', 'Calauan, Laguna', 'Taal, Batangas')), []);
});

test('an unchanged table gets no notes', () => {
    assert.deepStrictEqual(triageBudget(BASE, BASE), []);
});

test('a grammar violation is listed under its own Budget Portal heading', () => {
    const notes = triageBudget(BASE, budget('Albay Province', 'Bagac Bataan', 'Calauan, Laguna', 'Taal, Batangas'));
    assert.strictEqual(notes[0], '### Budget Portal: LGU name format\n');
    assert.match(notes[1], /^- \*\*Bagac Bataan\*\* — A city or municipality needs its province/);
    assert.ok(!notes.some(note => note.includes('Row order')), 'an unparseable row is not also reported out of order');
});

test('an unknown province is listed', () => {
    const notes = triageBudget(BASE, budget('Albay Province', 'Bagac, Bataan Province', 'Calauan, Laguna', 'Taal, Batangas'));
    assert.strictEqual(notes[0], '### Budget Portal: LGU name format\n');
    assert.match(notes[1], /^- \*\*Bagac, Bataan Province\*\* — "Bataan Province" is not a PSGC province/);
});

test('a changed row is checked too', () => {
    const notes = triageBudget(BASE, budget('Albay Province', 'Calauan, Laguna Province', 'Taal, Batangas'));
    assert.match(notes[1], /^- \*\*Calauan, Laguna Province\*\* — /);
});

test('an out-of-order row says where it belongs', () => {
    const notes = triageBudget(BASE, budget('Albay Province', 'Calauan, Laguna', 'Taal, Batangas', 'Bagac, Bataan'));
    assert.deepStrictEqual(notes.slice(0, 2), [
        '### Budget Portal: Row order\n',
        '- **Bagac, Bataan** belongs after **Albay Province** and before **Calauan, Laguna**.',
    ]);
});

test('rows the pull request did not touch are not reported', () => {
    // Existing rows out of order on both sides: not this pull request's doing.
    const unsorted = budget('Taal, Batangas', 'Albay Province');
    assert.deepStrictEqual(triageBudget(unsorted, budget('Taal, Batangas', 'Albay Province', 'Zamboanga City, Zamboanga del Sur')), []);
});

test('a BUDGET.md without the table markers gets no notes', () => {
    assert.deepStrictEqual(triageBudget('# Budget\n', budget('Bagac Bataan')), []);
});

if (failures > 0) {
    console.error(`\n${failures} test(s) failed.`);
    process.exit(1);
}
console.log('\nAll triage budget tests passed.');
