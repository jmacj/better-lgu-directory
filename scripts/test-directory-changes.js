// Zero-dependency test for the Directory changes generator (#597). Run with:
//
//   node scripts/test-directory-changes.js
//
// Drives scripts/directory-changes.js through its one interface: a base
// snapshot and the snapshots after it go in, a Release's Directory changes
// come out, as data and as the Markdown a reader sees in CHANGELOG.md.

const assert = require('assert');
const { directoryChanges, renderMarkdown } = require('./directory-changes.js');

let failures = 0;
function test(name, fn) {
    try {
        fn();
        console.log(`  ✓ ${name}`);
    } catch (err) {
        failures++;
        console.error(`  ✗ ${name}\n    ${err.stack.split('\n').slice(0, 3).join('\n    ')}`);
    }
}

function readme(...rows) {
    return [
        '# Directory',
        '<!-- SYNC_LGU_TABLE_START -->',
        '| LGU | Domain | Repository | Socials | Status | Maintainer/s |',
        '|-----|--------|------------|---------|--------|--------------|',
        ...rows,
        '<!-- SYNC_LGU_TABLE_END -->',
    ].join('\n');
}

function budget(...rows) {
    return [
        '<!-- SYNC_BUDGET_TABLE_START -->',
        '| LGU | Portal | Type | Repository | Maintainer/s |',
        '|---|---|---|---|---|',
        ...rows,
        '<!-- SYNC_BUDGET_TABLE_END -->',
    ].join('\n');
}

const JUAN = '[@juan](https://github.com/juan)';
const MARIA = '[@maria](https://github.com/maria)';
const ADOPT = '🤝 Open for Adoption';

// One README row. Every field has a default, so a fixture names only what it
// is about.
function entry({
    name = 'Calauan, Laguna',
    domain = '[bettercalauan.org](https://bettercalauan.org)',
    repo = '[GitHub](https://github.com/bettercalauan/bettercalauan)',
    socials = '[Facebook](https://facebook.com/bettercalauan)',
    status = '🟢 Active',
    maintainers = JUAN,
} = {}) {
    return `| ${name} | ${domain} | ${repo} | ${socials} | ${status} | ${maintainers} |`;
}

function portal({
    name = 'Albay Province',
    link = '[albay.example](https://albay.example)',
    type = '🏛️ Standalone',
    repo = '[GitHub](https://github.com/albay/portal)',
    maintainers = MARIA,
} = {}) {
    return `| ${name} | ${link} | ${type} | ${repo} | ${maintainers} |`;
}

function snap(pr, rows, budgetRows = null) {
    return {
        source: typeof pr === 'number' ? { pr } : { commit: pr },
        readme: readme(...rows),
        budget: budgetRows === null ? null : budget(...budgetRows),
    };
}

console.log('directory-changes');

test('a row added is listed under New with its status and PR', () => {
    const base = snap('base', [entry()]);
    const changes = directoryChanges(base, [
        snap(10, [entry(), entry({ name: 'Bay, Laguna', domain: '-', repo: '-', socials: '-', status: '🔵 Planned' })]),
    ]);
    assert.deepStrictEqual(changes.entries.new, [
        { name: 'Bay, Laguna', status: '🔵 Planned', sources: [{ pr: 10 }] },
    ]);
    const md = renderMarkdown(changes);
    assert.match(md, /- Bay, Laguna: 🔵 Planned \(\[#10\]\(https:\/\/github\.com\/jmacj\/better-lgu-directory\/pull\/10\)\)/);
});

const BAY = { name: 'Bay, Laguna', domain: '-', repo: '-', socials: '-', status: '🔵 Planned' };

test('a status change is shown as before → after with its PR', () => {
    const changes = directoryChanges(snap('base', [entry(BAY)]), [
        snap(11, [entry({ ...BAY, status: '🟡 Work in Progress' })]),
    ]);
    assert.deepStrictEqual(changes.entries.statusChanges, [
        { name: 'Bay, Laguna', steps: [{ from: '🔵 Planned', to: '🟡 Work in Progress', source: { pr: 11 } }] },
    ]);
    assert.match(renderMarkdown(changes), /\*\*Status changes\*\*\n\n- Bay, Laguna: 🔵 Planned → 🟡 Work in Progress \(\[#11\]/);
});

test('two status changes in one period read as one chain, each step with its PR', () => {
    const changes = directoryChanges(snap('base', [entry(BAY)]), [
        snap(11, [entry({ ...BAY, status: '🟡 Work in Progress' })]),
        snap(12, [entry({ ...BAY, status: '🟢 Active' })]),
    ]);
    assert.match(renderMarkdown(changes), /- Bay, Laguna: 🔵 Planned → 🟡 Work in Progress \(\[#11\][^)]*\)\) → 🟢 Active \(\[#12\]/);
});

test('Open for Adoption alongside ⚠️ Stale', () => {
    const changes = directoryChanges(snap('base', [entry(BAY)]), [
        snap(20, [entry({ ...BAY, status: '🔵 Planned<br>⚠️ Stale', maintainers: `${JUAN}<br>${ADOPT}` })]),
    ]);
    assert.deepStrictEqual(changes.entries.openForAdoption, [{ name: 'Bay, Laguna', route: 'stale', source: { pr: 20 } }]);
    assert.deepStrictEqual(changes.entries.statusChanges, [], 'the Stale tag is not a status change');
    assert.match(renderMarkdown(changes), /\*\*Now 🤝 Open for Adoption\*\*\n\n- Bay, Laguna: alongside ⚠️ Stale \(\[#20\]/);
});

test('Open for Adoption because the Entry became 🔴 Unmaintained', () => {
    const changes = directoryChanges(snap('base', [entry()]), [
        snap(21, [entry({ status: '🔴 Unmaintained', maintainers: `${JUAN}<br>${ADOPT}` })]),
    ]);
    assert.deepStrictEqual(changes.entries.openForAdoption, [{ name: 'Calauan, Laguna', route: 'unmaintained', source: { pr: 21 } }]);
    assert.strictEqual(changes.entries.statusChanges.length, 1, 'the status change is listed too');
    assert.match(renderMarkdown(changes), /- Calauan, Laguna: became 🔴 Unmaintained \(\[#21\]/);
});

const UNMAINTAINED_ADOPTABLE = { status: '🔴 Unmaintained', maintainers: `${JUAN}<br>${ADOPT}` };

test('adoption as a takeover: tag removed, Maintainer replaced', () => {
    const changes = directoryChanges(snap('base', [entry(UNMAINTAINED_ADOPTABLE)]), [
        snap(30, [entry({ status: '🟢 Active', maintainers: MARIA })]),
    ]);
    assert.deepStrictEqual(changes.entries.adopted, [{ name: 'Calauan, Laguna', kind: 'takeover', source: { pr: 30 } }]);
    assert.deepStrictEqual(changes.entries.otherUpdates, [], 'the Maintainer change is the adoption, not an update');
    assert.match(renderMarkdown(changes), /\*\*Adopted\*\*\n\n- Calauan, Laguna: taken over by a new Maintainer \(\[#30\]/);
});

test('adoption alongside the original Maintainer', () => {
    const changes = directoryChanges(snap('base', [entry(UNMAINTAINED_ADOPTABLE)]), [
        snap(31, [entry({ status: '🔴 Unmaintained', maintainers: `${JUAN}, ${MARIA}` })]),
    ]);
    assert.deepStrictEqual(changes.entries.adopted, [{ name: 'Calauan, Laguna', kind: 'alongside', source: { pr: 31 } }]);
});

test('a ⚠️ Stale tag change no other change explains is never dropped', () => {
    const changes = directoryChanges(snap('base', [entry({ ...BAY, status: '🔵 Planned<br>⚠️ Stale', maintainers: `${JUAN}<br>${ADOPT}` })]), [
        snap(34, [entry({ ...BAY, maintainers: `${JUAN}<br>${ADOPT}` })]),
    ]);
    assert.deepStrictEqual(changes.entries.otherUpdates, [{ name: 'Bay, Laguna', fields: ['no longer ⚠️ Stale'], source: { pr: 34 } }]);
});

test('a Maintainer change without the 🤝 tag is an update, not an adoption', () => {
    const changes = directoryChanges(snap('base', [entry()]), [snap(32, [entry({ maintainers: MARIA })])]);
    assert.deepStrictEqual(changes.entries.adopted, []);
    assert.deepStrictEqual(changes.entries.otherUpdates, [{ name: 'Calauan, Laguna', fields: ['Maintainer/s'], source: { pr: 32 } }]);
});

test('link and Socials changes are Other updates', () => {
    const changes = directoryChanges(snap('base', [entry()]), [
        snap(33, [entry({ domain: '[calauan.gov.ph](https://calauan.gov.ph)', socials: '[Facebook](https://facebook.com/bettercalauan), [X](https://x.com/calauan)' })]),
    ]);
    assert.deepStrictEqual(changes.entries.otherUpdates, [{ name: 'Calauan, Laguna', fields: ['link', 'Socials'], source: { pr: 33 } }]);
    assert.match(renderMarkdown(changes), /\*\*Other updates\*\*\n\n- Calauan, Laguna: link, Socials \(\[#33\]/);
});

test('a removed Entry lists its LGU Name and PR, never a reason', () => {
    const changes = directoryChanges(snap('base', [entry(), entry(BAY)]), [snap(40, [entry(BAY)])]);
    assert.deepStrictEqual(changes.entries.removed, [{ name: 'Calauan, Laguna', source: { pr: 40 } }]);
    const md = renderMarkdown(changes);
    assert.match(md, /\*\*Removed\*\*\n\n- Calauan, Laguna \(\[#40\]\([^)]*\)\)\n/);
});

test('an Entry new in the period appears once, under New, with its end status and every PR', () => {
    const changes = directoryChanges(snap('base', []), [
        snap(50, [entry(BAY)]),
        snap(51, [entry({ ...BAY, status: '🟢 Active', domain: '[betterbay.org](https://betterbay.org)' })]),
    ]);
    assert.deepStrictEqual(changes.entries.new, [{ name: 'Bay, Laguna', status: '🟢 Active', sources: [{ pr: 50 }, { pr: 51 }] }]);
    assert.deepStrictEqual(changes.entries.statusChanges, []);
    assert.deepStrictEqual(changes.entries.otherUpdates, []);
});

test('an Entry with several changes appears under each change type, each with its PR', () => {
    const changes = directoryChanges(snap('base', [entry(UNMAINTAINED_ADOPTABLE)]), [
        snap(60, [entry({ status: '🔴 Unmaintained', maintainers: MARIA })]),
        snap(61, [entry({ status: '🟢 Active', maintainers: MARIA })]),
    ]);
    assert.deepStrictEqual(changes.entries.adopted.map(item => item.source), [{ pr: 60 }]);
    assert.deepStrictEqual(changes.entries.statusChanges[0].steps.map(step => step.source), [{ pr: 61 }]);
});

test('a bulk PR is attributed to each Entry it changed', () => {
    const others = ['Alaminos, Laguna', 'Nagcarlan, Laguna'].map(name => ({ ...BAY, name }));
    const stale = row => ({ ...row, status: '🔵 Planned<br>⚠️ Stale', maintainers: `${JUAN}<br>${ADOPT}` });
    const changes = directoryChanges(snap('base', [entry(BAY), ...others.map(entry)]), [
        snap(70, [entry(stale(BAY)), ...others.map(row => entry(stale(row)))]),
    ]);
    assert.deepStrictEqual(changes.entries.openForAdoption.map(item => [item.name, item.source.pr]), [
        ['Alaminos, Laguna', 70], ['Bay, Laguna', 70], ['Nagcarlan, Laguna', 70],
    ]);
});

test('a direct commit with no PR is linked to the commit', () => {
    const changes = directoryChanges(snap('base', [entry(BAY)]), [
        snap('f215e26aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', [entry({ ...BAY, status: '🟡 Work in Progress' })]),
    ]);
    assert.match(renderMarkdown(changes), /\(\[f215e26\]\(https:\/\/github\.com\/jmacj\/better-lgu-directory\/commit\/f215e26a+\)\)/);
});

test('Entries are matched across renames, by portal or by the #452 list', () => {
    const changes = directoryChanges(
        snap('base', [entry({ name: 'Biñan, Laguna' }), entry({ name: 'Midsayap, North Cotabato', domain: '-', repo: '-', socials: '-', status: '🔵 Planned' })]),
        [snap(452, [entry({ name: 'Biñan City, Laguna' }), entry({ name: 'Midsayap, Cotabato', domain: '-', repo: '-', socials: '-', status: '🔵 Planned' })])],
    );
    assert.deepStrictEqual(changes.entries, { new: [], statusChanges: [], openForAdoption: [], adopted: [], removed: [], otherUpdates: [] });
    assert.match(renderMarkdown(changes), /No Directory changes\./);
});

test('cosmetic edits are left out: relabelled links, spacing, www, dashes, case', () => {
    const changes = directoryChanges(snap('base', [entry({ socials: '-' })]), [
        snap(80, [
            '|   Calauan, Laguna   | [Bettercalauan.org](https://www.bettercalauan.org/) | [Github](https://github.com/BetterCalauan/bettercalauan) | — | 🟢 Active | [@Juan](https://github.com/Juan) |',
        ]),
    ]);
    assert.deepStrictEqual(changes.entries.otherUpdates, []);
});

test('a status with the wrong emoji still reads as the status it names', () => {
    const changes = directoryChanges(snap('base', [entry({ ...BAY, status: '🔵 Work in Progress' })]), [
        snap(81, [entry({ ...BAY, status: '🟡 Work in Progress' })]),
    ]);
    assert.deepStrictEqual(changes.entries.statusChanges, []);
});

test('an Entry removed and put back in the same period is neither Removed nor New', () => {
    const changes = directoryChanges(snap('base', [entry(), entry(BAY)]), [
        snap(90, [entry(BAY)]),
        snap(91, [entry(), entry(BAY)]),
    ]);
    assert.deepStrictEqual(changes.entries.removed, []);
    assert.deepStrictEqual(changes.entries.new, []);
});

test('an Entry added, pulled and added again in one period is one New Entry with every PR', () => {
    const changes = directoryChanges(snap('base', []), [
        snap(352, [entry(BAY)]),
        snap('1bb3141aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', []),
        snap(493, [entry(BAY)]),
    ]);
    assert.deepStrictEqual(changes.entries.new.map(item => item.sources.map(s => s.pr || s.commit.slice(0, 7))), [[352, '1bb3141', 493]]);
    assert.deepStrictEqual(changes.entries.removed, []);
});

test('an Entry added and pulled in one period is neither New nor Removed', () => {
    const changes = directoryChanges(snap('base', []), [snap(352, [entry(BAY)]), snap(353, [])]);
    assert.deepStrictEqual(changes.entries.new, []);
    assert.deepStrictEqual(changes.entries.removed, []);
});

test('Budget Portals: New and Removed by LGU Name, other updates counted', () => {
    const iloilo = portal({ name: 'Iloilo Province', link: '[iloilo.example](https://iloilo.example)', repo: '-' });
    const changes = directoryChanges(snap('base', [entry()], [portal(), iloilo]), [
        snap(100, [entry()], [portal({ link: '[albay.gov.ph](https://albay.gov.ph)' }), portal({ name: 'Taal, Batangas', link: '[taal.example](https://taal.example)', repo: '-' })]),
    ]);
    assert.deepStrictEqual(changes.budget, {
        new: [{ name: 'Taal, Batangas', sources: [{ pr: 100 }] }],
        removed: [{ name: 'Iloilo Province', source: { pr: 100 } }],
        otherUpdates: 1,
    });
    const md = renderMarkdown(changes);
    assert.match(md, /\*\*New Budget Portals\*\*\n\n- Taal, Batangas \(\[#100\]/);
    assert.match(md, /\*\*Removed Budget Portals\*\*\n\n- Iloilo Province \(\[#100\]/);
    assert.match(md, /Other Budget Portal updates: 1\./);
});

test('a period before BUDGET.md existed has no Budget Portals', () => {
    const changes = directoryChanges(snap('base', [entry()]), [snap(101, [entry(), entry(BAY)])]);
    assert.strictEqual(changes.totals.budgetPortals, 0);
});

const MANY = Array.from({ length: 16 }, (_, i) => ({ ...BAY, name: `Place${String.fromCharCode(97 + i)}, Laguna` }));

test('more than 15 New Entries collapse into a <details> block', () => {
    const md = renderMarkdown(directoryChanges(snap('base', []), [snap(110, MANY.map(entry))]));
    assert.match(md, /<details markdown="1"><summary>New Entries \(16\)<\/summary>\n\n- Placea, Laguna/);
    assert.match(md, /- Placep, Laguna: 🔵 Planned \([^\n]*\)\n\n<\/details>/);
});

test('15 New Entries stay expanded', () => {
    const md = renderMarkdown(directoryChanges(snap('base', []), [snap(111, MANY.slice(0, 15).map(entry))]));
    assert.doesNotMatch(md, /<details/);
    assert.match(md, /\*\*New Entries\*\*/);
});

test('status changes never collapse, however many', () => {
    const md = renderMarkdown(directoryChanges(snap('base', MANY.map(entry)), [
        snap(112, MANY.map(row => entry({ ...row, status: '🟡 Work in Progress' }))),
    ]));
    assert.doesNotMatch(md, /<details/);
    assert.strictEqual((md.match(/→ 🟡 Work in Progress/g) || []).length, 16);
});

test('no GitHub handles anywhere in the output', () => {
    const changes = directoryChanges(snap('base', [entry(UNMAINTAINED_ADOPTABLE), entry(BAY)], [portal()]), [
        snap(120, [entry({ status: '🟢 Active', maintainers: MARIA }), entry({ ...BAY, maintainers: MARIA }), entry({ name: 'Pila, Laguna', domain: '-', repo: '-' })], [portal({ maintainers: JUAN })]),
    ]);
    const md = renderMarkdown(changes);
    assert.doesNotMatch(md, /@|juan|maria/i);
    assert.doesNotMatch(JSON.stringify(changes), /juan|maria/i);
});

test('each Release states its totals at the end of the period', () => {
    const changes = directoryChanges(snap('base', [entry()], [portal()]), [snap(130, [entry(), entry(BAY)], [portal()])]);
    assert.deepStrictEqual(changes.totals, { entries: 2, active: 1, budgetPortals: 1 });
    assert.match(renderMarkdown(changes), /At month end: 2 Entries, 1 🟢 Active, 1 Budget Portal\./);
    assert.match(renderMarkdown(changes, { totalsLabel: 'So far' }), /So far: 2 Entries/);
});

test('totals leave out Budget Portals before there were any', () => {
    const md = renderMarkdown(directoryChanges(snap('base', [entry()]), [snap(131, [entry(), entry(BAY)])]));
    assert.match(md, /At month end: 2 Entries, 1 🟢 Active\.\n/);
});

test('fails on a row it cannot classify', () => {
    assert.throws(() => directoryChanges(snap('base', [entry()]), [snap(140, [entry({ status: '🟣 Launched' })])]), /#140: README\.md row 1: can't classify status "🟣 Launched"/);
    assert.throws(() => directoryChanges(snap('base', [entry()]), [snap(141, ['| Calauan, Laguna | - | - |'])]), /#141: README\.md row 1: expected 6 cells/);
});

// The real tables, every month since launch, up to this checkout's HEAD — in
// CI the PR's merge commit, so a malformed row in the PR fails here. Needs the
// full history (fetch-depth: 0 in test-scripts.yml).
const { execFileSync } = require('child_process');
const { snapshotsFromGit, monthPeriod, manilaMonth } = require('./directory-changes.js');

function shallow() {
    return execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() === 'true';
}

test('every month of the real README.md and BUDGET.md history classifies', () => {
    assert.ok(!shallow(), 'this test needs the full git history: check out with fetch-depth: 0');
    const last = manilaMonth();
    for (let month = '2026-04'; month <= last;) {
        const period = monthPeriod(month);
        const { base, snapshots } = snapshotsFromGit({ ref: 'HEAD', since: period.since, until: period.until });
        renderMarkdown(directoryChanges(base, snapshots));
        const [year, m] = month.split('-').map(Number);
        month = m === 12 ? `${year + 1}-01` : `${year}-${String(m + 1).padStart(2, '0')}`;
    }
});

test('November 2026 shows no false removals or additions from the #452 renames', () => {
    const period = monthPeriod('2026-11');
    const { base, snapshots } = snapshotsFromGit({ ref: 'HEAD', since: period.since, until: period.until });
    const changes = directoryChanges(base, snapshots);
    assert.deepStrictEqual(changes.entries.removed, []);
    // Entries added earlier in November and renamed by #452 are New, but none
    // may be New *because of* #452.
    assert.deepStrictEqual(changes.entries.new.filter(item => item.sources[0].pr === 452), []);
});

if (failures > 0) {
    console.error(`\n${failures} test(s) failed.`);
    process.exit(1);
}
console.log('\nAll tests passed.');
