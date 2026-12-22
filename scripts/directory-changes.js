// Directory changes generator (#597): what happened to the directory's Entries
// and Budget Portals over one Release, worked out from the history of
// README.md and BUDGET.md. Directory changes are never written by hand; the
// month-closing PR pastes this script's Markdown into CHANGELOG.md, and the
// sync pipeline writes the open Release's into _data/open_release.yml for the
// Latest Updates page. See **Release** in CONTEXT.md and "Releases" in
// CONTRIBUTING.md.
//
// Pure core: directoryChanges(base, snapshots) takes the tables as they stood
// when the period opened (`base`) and one snapshot per commit after it, each
// `{ source: { pr } | { commit }, readme, budget }` with the file contents (or
// null when the file didn't exist). renderMarkdown() turns the result into the
// CHANGELOG.md section. The git-reading wrapper at the bottom only builds the
// snapshots.
//
// Rows are read leniently, not with the syncs' validators, because old
// revisions predate today's rules (the Facebook column, names before #307).
// The reader still fails on a row it can't classify — too few cells, no name,
// or a status it doesn't know — so a malformed row stops CI instead of
// vanishing from a Release.
//
// Usage:
//   node scripts/directory-changes.js --month 2026-11     Markdown for a closed month
//   node scripts/directory-changes.js --open [out.yml]    the open Release, as YAML
// Both read origin/main's history; pass --ref <ref> to read another.

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const {
    parseTable,
    splitCellLines,
    parseRepoCell,
    extractDomainLink,
    EMPTY_MARKERS,
    VALID_STATUSES,
    STALE_TAG,
    ADOPTION_TAG,
    FUNDING_TAG,
    yamlStr,
} = require('./sync-to-data');
const { extractHandles } = require('./maintainer-profiles');
const { fold, compareLguNames } = require('./lgu-name');

const REPO_URL = 'https://github.com/jmacj/better-lgu-directory';
const LGU_START = '<!-- SYNC_LGU_TABLE_START -->';
const LGU_END = '<!-- SYNC_LGU_TABLE_END -->';
const BUDGET_START = '<!-- SYNC_BUDGET_TABLE_START -->';
const BUDGET_END = '<!-- SYNC_BUDGET_TABLE_END -->';

const ACTIVE = '🟢 Active';
const UNMAINTAINED = '🔴 Unmaintained';

// Lists longer than this render collapsed in a <details>. Only New and Other
// updates collapse: status changes, adoptions, Open for Adoption and removals
// are the news, and stay expanded.
const COLLAPSE_OVER = 15;

// The one-time renames of #452 (#307's naming format), old → new. Most of them
// also match by Domain or Repository; this list is the fallback for the rows
// that have neither (Midsayap). Budget Portal renames are a subset.
const RENAMES = new Map([
    ['Aparri, Cagayan Valley', 'Aparri, Cagayan'],
    ['Balanga, Bataan', 'Balanga City, Bataan'],
    ['Bayawan, Negros Oriental', 'Bayawan City, Negros Oriental'],
    ['Biñan, Laguna', 'Biñan City, Laguna'],
    ['Calamba, Laguna', 'Calamba City, Laguna'],
    ['Calapan, Oriental Mindoro', 'Calapan City, Oriental Mindoro'],
    ['Carmona, Cavite', 'Carmona City, Cavite'],
    ['City of Manila, Metro Manila', 'Manila City, Metro Manila'],
    ['City of Mati, Davao Oriental', 'Mati City, Davao Oriental'],
    ['City of San Fernando, La Union', 'San Fernando City, La Union'],
    ['City of San Fernando, Pampanga', 'San Fernando City, Pampanga'],
    ['City of Santa Rosa, Laguna', 'Santa Rosa City, Laguna'],
    ['Davao City, Davao Del Sur', 'Davao City, Davao del Sur'],
    ['Davao del Sur, Davao Region', 'Davao del Sur Province'],
    ['General Trias, Cavite', 'General Trias City, Cavite'],
    ['Iriga, Camarines Sur', 'Iriga City, Camarines Sur'],
    ['Lal-lo, Cagayan Valley', 'Lal-lo, Cagayan'],
    ['Lapu Lapu City, Cebu', 'Lapu-Lapu City, Cebu'],
    ['Legazpi, Albay', 'Legazpi City, Albay'],
    ['Malolos, Bulacan', 'Malolos City, Bulacan'],
    ['Meycauayan, Bulacan', 'Meycauayan City, Bulacan'],
    ['Midsayap, North Cotabato', 'Midsayap, Cotabato'],
    ['Panabo City, Davao Del Norte', 'Panabo City, Davao del Norte'],
    ['Piat, Cagayan Valley', 'Piat, Cagayan'],
    ['San Jose Del Monte, Bulacan', 'San Jose del Monte City, Bulacan'],
    ['San Pablo, Laguna', 'San Pablo City, Laguna'],
    ['San Pedro, Laguna', 'San Pedro City, Laguna'],
    ['Tuguegarao, Cagayan Valley', 'Tuguegarao City, Cagayan'],
]);

// ---------------------------------------------------------------- reading rows

function isEmpty(cell) {
    return EMPTY_MARKERS.includes(String(cell || '').trim());
}

// A URL reduced to what identifies it: case, scheme, `www.` and a trailing
// slash are cosmetic.
function normUrl(url) {
    return String(url || '')
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\//, '')
        .replace(/^www\./, '')
        .replace(/\/+$/, '');
}

// Every link target in a cell, normalized and sorted: relabelling a link
// (`[Github]` → `[GitHub]`) or reordering a cell's links is cosmetic.
function linkKey(cell) {
    const urls = [];
    const pattern = /\]\(([^)]*(?:\([^)]*\)[^)]*)*)\)/g;
    let match;
    while ((match = pattern.exec(String(cell || ''))) !== null) {
        urls.push(normUrl(match[1]));
    }
    return urls.sort().join(' ');
}

function handlesOf(cell) {
    return extractHandles(cell).map(handle => handle.toLowerCase()).sort();
}

// A status by its label, so a wrong emoji (`🔵 Work in Progress`) still reads
// as the status it names. An unknown label is a malformed row.
function canonicalStatus(primary, where) {
    const label = String(primary || '').replace(/^\S+\s+/, '').trim().toLowerCase();
    const status = VALID_STATUSES.find(valid => valid.replace(/^\S+\s+/, '').toLowerCase() === label);
    if (!status) {
        throw new Error(`${where}: can't classify status "${primary}".`);
    }
    return status;
}

function requireName(name, where) {
    if (isEmpty(name)) {
        throw new Error(`${where}: row has no LGU name.`);
    }
}

function repoIdOf(repoCell) {
    const repo = parseRepoCell(repoCell);
    return repo ? `${repo.owner}/${repo.repo}`.toLowerCase() : '';
}

function readEntry(cells, where) {
    if (cells.length < 6) {
        throw new Error(`${where}: expected 6 cells, found ${cells.length}.`);
    }
    const [name, domainCell, repoCell, socialsCell, statusCell, maintainerCell] = cells;
    requireName(name, where);
    const [statusLine, ...statusTags] = splitCellLines(statusCell);
    const maintainerLines = splitCellLines(maintainerCell);
    const [portal = '', ...domainExtra] = splitCellLines(domainCell);
    const portalUrl = isEmpty(portal) ? '' : normUrl(extractDomainLink(portal).url);
    return {
        name,
        status: canonicalStatus(statusLine, where),
        stale: statusTags.includes(STALE_TAG),
        adoption: maintainerLines.includes(ADOPTION_TAG),
        host: portalUrl.split('/')[0],
        repoId: repoIdOf(repoCell),
        fields: {
            link: portalUrl,
            'funding page': linkKey(domainExtra.filter(line => line.includes(FUNDING_TAG)).join(' ')),
            repository: isEmpty(repoCell) ? '' : linkKey(repoCell),
            Socials: isEmpty(socialsCell) ? '' : linkKey(socialsCell),
        },
        handles: handlesOf(maintainerLines.filter(line => line !== ADOPTION_TAG).join(' ')),
    };
}

function readPortal(cells, where) {
    if (cells.length < 5) {
        throw new Error(`${where}: expected 5 cells, found ${cells.length}.`);
    }
    const [name, portalCell, typeCell, repoCell, maintainerCell] = cells;
    requireName(name, where);
    const portalLink = linkKey(portalCell);
    return {
        name,
        host: portalLink.split('/')[0],
        repoId: repoIdOf(repoCell),
        fields: {
            portal: portalLink,
            type: String(typeCell).trim().toLowerCase(),
            repository: isEmpty(repoCell) ? '' : linkKey(repoCell),
        },
        handles: handlesOf(maintainerCell),
    };
}

// The README before the sync markers (2026-04-06 to -10) had the one table
// alone, starting at its `| LGU |` header row: wrap it in markers to read it
// the same way.
function withMarkers(content, start, end) {
    if (content.includes(start) && content.includes(end)) {
        return content;
    }
    const lines = content.split('\n');
    const header = lines.findIndex(line => /^\|\s*LGU\s*\|/.test(line));
    if (header === -1) {
        return null;
    }
    let last = header;
    while (last + 1 < lines.length && lines[last + 1].trim().startsWith('|')) {
        last++;
    }
    return [start, ...lines.slice(header, last + 1), end].join('\n');
}

function readRows(content, start, end, file, reader, where) {
    if (content === null || content === undefined) {
        return [];
    }
    const table = withMarkers(content, start, end);
    if (table === null) {
        throw new Error(`${where}: ${file} has no table markers.`);
    }
    return parseTable(table, start, end, file)
        .filter(cells => cells.some(cell => cell !== ''))
        .map((cells, index) => reader(cells, `${where}: ${file} row ${index + 1}`));
}

// A source is the PR a change came from, `{ pr }`, or the commit for a direct
// commit with no PR, `{ commit }`. These three are the only code that tells
// them apart.
function sourceLabel(source) {
    return source.pr !== undefined ? `#${source.pr}` : String(source.commit).slice(0, 7);
}

function sourceUrl(source) {
    return source.pr !== undefined ? `${REPO_URL}/pull/${source.pr}` : `${REPO_URL}/commit/${source.commit}`;
}

function sameSource(a, b) {
    return a.pr === b.pr && a.commit === b.commit;
}

function readSnapshot(snapshot) {
    const where = sourceLabel(snapshot.source || { commit: 'base' });
    return {
        source: snapshot.source,
        entries: readRows(snapshot.readme, LGU_START, LGU_END, 'README.md', readEntry, where),
        portals: readRows(snapshot.budget, BUDGET_START, BUDGET_END, 'BUDGET.md', readPortal, where),
    };
}

// ------------------------------------------------------------ matching rows

// The rules that say a row in one revision is the same Entry as a row in the
// next, tried in order so the surest match wins: same name, a #452 rename, the
// same name up to case and punctuation, then the same portal or repository.
const MATCH_RULES = [
    (a, b) => a.name === b.name && a.host === b.host && a.repoId === b.repoId,
    (a, b) => a.name === b.name,
    (a, b) => RENAMES.get(a.name) === b.name,
    (a, b) => fold(a.name) === fold(b.name),
    (a, b) => a.host !== '' && a.host === b.host,
    (a, b) => a.repoId !== '' && a.repoId === b.repoId,
];

// Pairs `previous` ([id, row]) with `rows`. Returns the matched [id, row]
// pairs, the rows left unmatched, and the ids left unmatched.
function matchRows(previous, rows) {
    const unmatchedPrev = [...previous];
    const unmatchedRows = [...rows];
    const matched = [];
    for (const rule of MATCH_RULES) {
        for (let i = 0; i < unmatchedPrev.length; i++) {
            const [id, prevRow] = unmatchedPrev[i];
            const j = unmatchedRows.findIndex(row => rule(prevRow, row));
            if (j !== -1) {
                matched.push([id, unmatchedRows[j]]);
                unmatchedRows.splice(j, 1);
                unmatchedPrev.splice(i, 1);
                i--;
            }
        }
    }
    return { matched, added: unmatchedRows, gone: unmatchedPrev };
}

// ---------------------------------------------------------------- tracking

function addSource(list, source) {
    if (!list.some(existing => sameSource(existing, source))) {
        list.push(source);
    }
}

function handlesChanged(prev, cur) {
    return prev.handles.join(' ') !== cur.handles.join(' ');
}

function changedFields(prev, cur) {
    return Object.keys(cur.fields).filter(field => prev.fields[field] !== cur.fields[field]);
}

// Follows one table through the period. `onChange(id, prev, cur, source)` is
// called for each matched row that changed; New and Removed are tracked here.
function followTable(base, snapshots, rowsOf, onChange) {
    let nextId = 0;
    let current = new Map(rowsOf(base).map(row => [nextId++, row]));
    const added = new Map(); // id → { sources }
    const removed = new Map(); // id → { row, source }, cleared if the row comes back
    for (const snapshot of snapshots) {
        const { matched, added: newRows, gone } = matchRows(current, rowsOf(snapshot));
        const next = new Map(matched);
        // A row that disappeared earlier in the period and is back (moved, or
        // removed by mistake) is the same Entry, not a new one.
        const { matched: returned, added: reallyNew } = matchRows(
            [...removed].map(([id, record]) => [id, record.row]),
            newRows,
        );
        for (const [id, row] of returned) {
            const { row: before } = removed.get(id);
            removed.delete(id);
            next.set(id, row);
            if (added.has(id)) {
                addSource(added.get(id).sources, snapshot.source);
            } else {
                onChange(id, before, row, snapshot.source);
            }
        }
        for (const row of reallyNew) {
            const id = nextId++;
            next.set(id, row);
            added.set(id, { sources: [snapshot.source] });
        }
        for (const [id, row] of gone) {
            // A row new in this period and gone again stays in `added` and
            // `removed` both: if it comes back it is still one New Entry with
            // every PR, and if not it is left out (see the return below).
            if (added.has(id)) {
                addSource(added.get(id).sources, snapshot.source);
            }
            removed.set(id, { row, source: snapshot.source });
        }
        for (const [id, row] of matched) {
            const prev = current.get(id);
            if (added.has(id)) {
                if (JSON.stringify(prev) !== JSON.stringify(row)) {
                    addSource(added.get(id).sources, snapshot.source);
                }
            } else {
                onChange(id, prev, row, snapshot.source);
            }
        }
        current = next;
    }
    // New and gone within the period: it never stood at a Release boundary,
    // so it is neither New nor Removed.
    for (const id of [...added.keys()].filter(id => removed.has(id))) {
        added.delete(id);
        removed.delete(id);
    }
    return { current, added, removed };
}

// The README order. Names from before #307's naming format don't parse;
// those fall back to plain folded order, which only affects list order.
function byName(a, b) {
    try {
        return compareLguNames(a.name, b.name);
    } catch {
        return fold(a.name) < fold(b.name) ? -1 : fold(a.name) > fold(b.name) ? 1 : 0;
    }
}

// --------------------------------------------------------------- the core

// base, snapshots → {
//   entries: { new, statusChanges, openForAdoption, adopted, removed, otherUpdates },
//   budget: { new, removed, otherUpdates },  // otherUpdates is a count
//   totals: { entries, active, budgetPortals },
// }
// Each item carries the PR or commit that made it. An Entry new in the period
// appears once, under New, with its status at the end and every source.
function directoryChanges(base, snapshots) {
    const baseState = readSnapshot(base);
    const states = snapshots.map(readSnapshot);

    const statusSteps = new Map(); // id → [{ from, to, source }]
    const openForAdoption = [];
    const adopted = [];
    const otherUpdates = [];

    const entries = followTable(baseState, states, state => state.entries, (id, prev, cur, source) => {
        if (prev.status !== cur.status) {
            if (!statusSteps.has(id)) {
                statusSteps.set(id, []);
            }
            statusSteps.get(id).push({ from: prev.status, to: cur.status, source });
        }
        const maintainersChanged = handlesChanged(prev, cur);
        let maintainersReported = false;
        if (!prev.adoption && cur.adoption) {
            const route = cur.stale ? 'stale' : cur.status === UNMAINTAINED ? 'unmaintained' : 'other';
            openForAdoption.push({ id, route, source });
        } else if (prev.adoption && !cur.adoption && maintainersChanged) {
            const kept = prev.handles.every(handle => cur.handles.includes(handle));
            adopted.push({ id, kind: kept && prev.handles.length > 0 ? 'alongside' : 'takeover', source });
            maintainersReported = true;
        }
        const fields = changedFields(prev, cur);
        if (maintainersChanged && !maintainersReported) {
            fields.push('Maintainer/s');
        }
        if (prev.adoption && !cur.adoption && !maintainersChanged) {
            fields.push(`no longer ${ADOPTION_TAG}`);
        } else if (prev.stale !== cur.stale && prev.adoption === cur.adoption) {
            // A ⚠️ Stale flip that no adoption change explains. The sync's
            // rules make it rare, but a real table change is never dropped.
            fields.push(cur.stale ? STALE_TAG : `no longer ${STALE_TAG}`);
        }
        if (fields.length > 0) {
            otherUpdates.push({ id, fields, source });
        }
    });

    const budgetUpdated = new Set();
    const portals = followTable(baseState, states, state => state.portals, (id, prev, cur) => {
        if (changedFields(prev, cur).length > 0 || handlesChanged(prev, cur)) {
            budgetUpdated.add(id);
        }
    });

    const nameOf = id => entries.current.get(id).name;
    const endState = states.length > 0 ? states[states.length - 1] : baseState;

    return {
        entries: {
            new: [...entries.added]
                .map(([id, { sources }]) => ({ name: nameOf(id), status: entries.current.get(id).status, sources }))
                .sort(byName),
            statusChanges: [...statusSteps]
                .filter(([id]) => entries.current.has(id))
                .map(([id, steps]) => ({ name: nameOf(id), steps }))
                .sort(byName),
            openForAdoption: openForAdoption
                .filter(({ id }) => entries.current.has(id))
                .map(({ id, route, source }) => ({ name: nameOf(id), route, source }))
                .sort(byName),
            adopted: adopted
                .filter(({ id }) => entries.current.has(id))
                .map(({ id, kind, source }) => ({ name: nameOf(id), kind, source }))
                .sort(byName),
            removed: [...entries.removed]
                .map(([, { row, source }]) => ({ name: row.name, source }))
                .sort(byName),
            otherUpdates: otherUpdates
                .filter(({ id }) => entries.current.has(id))
                .map(({ id, fields, source }) => ({ name: nameOf(id), fields, source }))
                .sort(byName),
        },
        budget: {
            new: [...portals.added]
                .map(([id, { sources }]) => ({ name: portals.current.get(id).name, sources }))
                .sort(byName),
            removed: [...portals.removed]
                .map(([, { row, source }]) => ({ name: row.name, source }))
                .sort(byName),
            otherUpdates: [...budgetUpdated].filter(id => portals.current.has(id)).length,
        },
        totals: {
            entries: endState.entries.length,
            active: endState.entries.filter(row => row.status === ACTIVE).length,
            budgetPortals: endState.portals.length,
        },
    };
}

// --------------------------------------------------------------- rendering

function sourceLink(source) {
    return `[${sourceLabel(source)}](${sourceUrl(source)})`;
}

function sourcesText(sources) {
    return `(${sources.map(sourceLink).join(', ')})`;
}

const ADOPTION_ROUTE = {
    stale: 'alongside ⚠️ Stale',
    unmaintained: 'became 🔴 Unmaintained',
    other: 'tagged',
};

const ADOPTION_KIND = {
    takeover: 'taken over by a new Maintainer',
    alongside: 'a new Maintainer joined the original',
};

function plural(count, one, many) {
    return `${count} ${count === 1 ? one : many}`;
}

// A titled list, collapsed in a <details> when `collapsible` and longer than
// COLLAPSE_OVER. `markdown="1"` is what the Pages build (kramdown) needs to
// render the list inside; GitHub ignores it.
function section(title, lines, collapsible = false) {
    if (lines.length === 0) {
        return [];
    }
    if (collapsible && lines.length > COLLAPSE_OVER) {
        return [
            `<details markdown="1"><summary>${title} (${lines.length})</summary>`,
            '',
            ...lines,
            '',
            '</details>',
            '',
        ];
    }
    return [`**${title}**`, '', ...lines, ''];
}

// The Directory changes section as CHANGELOG.md Markdown. `heading` is the
// line above it; `totalsLabel` introduces the totals ("At month end" for a
// closed Release, "So far" for the open one).
function renderMarkdown(changes, { heading = '### Directory changes', totalsLabel = 'At month end' } = {}) {
    const { entries, budget, totals } = changes;
    const lines = [heading, ''];
    const budgetTotal = totals.budgetPortals > 0 ? `, ${plural(totals.budgetPortals, 'Budget Portal', 'Budget Portals')}` : '';
    lines.push(`${totalsLabel}: ${plural(totals.entries, 'Entry', 'Entries')}, ${totals.active} ${ACTIVE}${budgetTotal}.`, '');

    const empty = Object.values(entries).every(list => list.length === 0)
        && budget.new.length === 0 && budget.removed.length === 0 && budget.otherUpdates === 0;
    if (empty) {
        lines.push('No Directory changes.', '');
        return lines.join('\n').trimEnd() + '\n';
    }

    lines.push(...section('Status changes', entries.statusChanges.map(({ name, steps }) =>
        `- ${name}: ${steps[0].from}${steps.map(step => ` → ${step.to} (${sourceLink(step.source)})`).join('')}`)));
    lines.push(...section(`Now ${ADOPTION_TAG}`, entries.openForAdoption.map(({ name, route, source }) =>
        `- ${name}: ${ADOPTION_ROUTE[route]} ${sourcesText([source])}`)));
    lines.push(...section('Adopted', entries.adopted.map(({ name, kind, source }) =>
        `- ${name}: ${ADOPTION_KIND[kind]} ${sourcesText([source])}`)));
    lines.push(...section('Removed', entries.removed.map(({ name, source }) =>
        `- ${name} ${sourcesText([source])}`)));
    lines.push(...section('New Entries', entries.new.map(({ name, status, sources }) =>
        `- ${name}: ${status} ${sourcesText(sources)}`), true));
    lines.push(...section('Other updates', entries.otherUpdates.map(({ name, fields, source }) =>
        `- ${name}: ${fields.join(', ')} ${sourcesText([source])}`), true));
    lines.push(...section('New Budget Portals', budget.new.map(({ name, sources }) =>
        `- ${name} ${sourcesText(sources)}`), true));
    lines.push(...section('Removed Budget Portals', budget.removed.map(({ name, source }) =>
        `- ${name} ${sourcesText([source])}`)));
    if (budget.otherUpdates > 0) {
        lines.push(`Other Budget Portal updates: ${budget.otherUpdates}.`, '');
    }
    return lines.join('\n').trimEnd() + '\n';
}

// ------------------------------------------------- reading git (thin, untested)

// The open Release's Directory changes block in CHANGELOG.md, between these
// two comments: on GitHub it shows a short "written when the month closes"
// note, and the Latest Updates page on main-pages swaps the whole block for
// _data/open_release.yml's Markdown, so the sync never edits CHANGELOG.md. The
// month-closing PR replaces the block with the month's final Directory changes.
const OPEN_RELEASE_MARKER = '<!-- OPEN_RELEASE_DIRECTORY_CHANGES -->';
const OPEN_RELEASE_END_MARKER = '<!-- /OPEN_RELEASE_DIRECTORY_CHANGES -->';
const MANILA_OFFSET = '+08:00';

function git(args) {
    return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
}

function showFile(sha, file) {
    try {
        return git(['show', `${sha}:${file}`]);
    } catch {
        return null; // the file didn't exist yet at this commit
    }
}

// The PR a commit came from: the last `(#N)` of a squash merge's subject, or
// the number of a merge commit. Direct commits have none.
function prOf(subject) {
    const squash = [...subject.matchAll(/\(#(\d+)\)/g)].pop();
    if (squash) {
        return Number(squash[1]);
    }
    const merge = /^Merge pull request #(\d+)/.exec(subject);
    return merge ? Number(merge[1]) : null;
}

function snapshotAt(sha, source) {
    return { source, readme: showFile(sha, 'README.md'), budget: showFile(sha, 'BUDGET.md') };
}

// Snapshots of `ref`'s first-parent history (main's merged PRs and direct
// commits) for the period [since, until), as ISO times. The base is the tables
// as they stood at `since` — or, for the launch month, the initial commit:
// 2026.04 describes the launch Entries in its notes, not as New.
function snapshotsFromGit({ ref = 'origin/main', since, until }) {
    const baseSha = git(['rev-list', '-1', '--first-parent', `--before=${since}`, ref]).trim()
        || git(['rev-list', '--first-parent', '--max-parents=0', ref]).trim().split('\n')[0];
    const untilMs = Date.parse(until);
    const commits = git(['log', '--first-parent', '--reverse', '--format=%H%x09%cI%x09%s', `${baseSha}..${ref}`, '--', 'README.md', 'BUDGET.md'])
        .split('\n')
        .filter(Boolean)
        .map(line => {
            const [sha, date, ...subject] = line.split('\t');
            return { sha, date, subject: subject.join('\t') };
        })
        .filter(commit => Date.parse(commit.date) < untilMs);
    return {
        base: snapshotAt(baseSha, { commit: baseSha }),
        snapshots: commits.map(({ sha, subject }) => {
            const pr = prOf(subject);
            return snapshotAt(sha, pr === null ? { commit: sha } : { pr });
        }),
    };
}

// `2026-11` → the month's bounds in Manila time, and its Release name.
function monthPeriod(month) {
    const match = /^(\d{4})-(\d{2})$/.exec(month);
    if (!match) {
        throw new Error(`Expected a month as YYYY-MM, got "${month}".`);
    }
    const year = Number(match[1]);
    const monthNumber = Number(match[2]);
    const next = monthNumber === 12 ? `${year + 1}-01` : `${year}-${String(monthNumber + 1).padStart(2, '0')}`;
    return {
        name: `${match[1]}.${match[2]}`,
        since: `${month}-01T00:00:00${MANILA_OFFSET}`,
        until: `${next}-01T00:00:00${MANILA_OFFSET}`,
    };
}

const MANILA_OFFSET_MS = 8 * 3600 * 1000; // MANILA_OFFSET in milliseconds

function manilaMonth(date = new Date()) {
    return new Date(date.getTime() + MANILA_OFFSET_MS).toISOString().slice(0, 7);
}

// The open Release's month from CHANGELOG.md's `## [YYYY.MM] - In progress`
// heading, as `YYYY-MM`, or null if there is none.
function openReleaseMonth(changelog) {
    const match = /^## \[(\d{4})\.(\d{2})(?:\.\d+)?\] - In progress\s*$/m.exec(changelog);
    return match ? `${match[1]}-${match[2]}` : null;
}

function openReleaseYaml(name, markdown) {
    const body = markdown.trimEnd().split('\n').map(line => (line === '' ? '' : `  ${line}`)).join('\n');
    return [
        '# Generated by scripts/directory-changes.js --open on every sync. Never edit by hand.',
        `name: "${yamlStr(name)}"`,
        `marker: "${yamlStr(OPEN_RELEASE_MARKER)}"`,
        `end_marker: "${yamlStr(OPEN_RELEASE_END_MARKER)}"`,
        'markdown: |',
        body,
        '',
    ].join('\n');
}

function main(argv) {
    const refIndex = argv.indexOf('--ref');
    const ref = refIndex === -1 ? 'origin/main' : argv[refIndex + 1];
    if (argv.includes('--open')) {
        const changelog = fs.readFileSync(path.join(__dirname, '../CHANGELOG.md'), 'utf8');
        const period = monthPeriod(openReleaseMonth(changelog) || manilaMonth());
        // Capped at the month's end: until the closing PR merges, changes
        // after it belong to the next Release, not under this heading. A
        // minute's slack keeps a commit made this second inside the period.
        const now = new Date(Date.now() + 60 * 1000).toISOString();
        const until = Date.parse(now) < Date.parse(period.until) ? now : period.until;
        const { base, snapshots } = snapshotsFromGit({ ref, since: period.since, until });
        const markdown = renderMarkdown(directoryChanges(base, snapshots), { totalsLabel: 'So far' });
        // The optional output path: the first bare argument after --open
        // that isn't --ref's value.
        const out = argv.find((arg, i) => i > argv.indexOf('--open') && !arg.startsWith('--') && argv[i - 1] !== '--ref')
            || path.join(__dirname, '../_data/open_release.yml');
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, openReleaseYaml(period.name, markdown));
        console.log(`✅ Wrote the open Release (${period.name}) Directory changes to ${out}`);
        return;
    }
    const monthIndex = argv.indexOf('--month');
    if (monthIndex === -1) {
        throw new Error('Usage: directory-changes.js --month YYYY-MM | --open [out.yml] [--ref <ref>]');
    }
    const period = monthPeriod(argv[monthIndex + 1]);
    const { base, snapshots } = snapshotsFromGit({ ref, since: period.since, until: period.until });
    process.stdout.write(renderMarkdown(directoryChanges(base, snapshots)));
}

if (require.main === module) {
    try {
        main(process.argv.slice(2));
    } catch (error) {
        console.error(`\n❌ DIRECTORY CHANGES FAILED: ${error.message}`);
        process.exit(1);
    }
}

module.exports = {
    directoryChanges,
    renderMarkdown,
    snapshotsFromGit,
    monthPeriod,
    manilaMonth,
};
