---
layout: default
title: Home
container: page
---
# BetterGov.ph — LGU Directory

<!-- Page intro beside a "Get involved" panel (.intro in assets/css/style.css):
     the text keeps its reading width and the panel uses the space beside it. -->
<div class="intro" markdown="1">
<div class="intro__main" markdown="1">

A community-maintained directory of **Better LGU** digital transparency portals across the Philippines — find an existing portal before you build, contribute to one, or start your own. Each entry links to the LGU's portal, source repository, and social pages, along with its current maintenance status.

</div>
<aside class="intro__aside not-prose" aria-label="Get involved">
<p class="eyebrow">Get involved</p>
<ul class="intro__links" role="list">
<li><a class="arrow-link" href="{{ '/contributing' | relative_url }}">Add your LGU to the directory {% include arrow-icon.html %}</a></li>
<li><a class="arrow-link" href="{{ '/guide' | relative_url }}">Start your own Better LGU {% include arrow-icon.html %}</a></li>
<li><a class="arrow-link" href="{{ '/templates' | relative_url }}">Browse starter templates {% include arrow-icon.html %}</a></li>
</ul>
</aside>
</div>

## Directory {#directory-table}

<!-- Interactive Search, Filters and Sort (#448). Styles: .directory-controls in assets/css/style.css.
     The BetterGov.ph directory listing pattern: a big search field (an example
     query as the placeholder, a real label for screen readers) and flat filter
     buttons above the results. -->
<div class="not-prose directory-controls">
    <div class="dc-search">
        <svg class="dc-search__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
        </svg>
        <label for="lgu-search" class="sr-only">Search LGUs by name, province or region</label>
        <input type="search" id="lgu-search" oninput="filterDirectory()" placeholder="Try: Baguio or Laguna" autocomplete="off" class="dc-search__input">
    </div>
    <div class="dc-fields">
        <div class="dc-field dc-field--region">
            <label for="region-filter" class="dc-label">Region</label>
            <select id="region-filter" onchange="filterDirectory()" class="dc-select">
                <option value="">All regions</option>
                {%- for region in site.data.regions %}
                <option value="{{ region.name | escape }}">{{ region.psgc_name | default: region.name }}</option>
                {%- endfor %}
            </select>
        </div>
        <div class="dc-field">
            <label for="status-filter" class="dc-label">Status</label>
            <select id="status-filter" onchange="filterDirectory()" class="dc-select">
                <option value="">All statuses</option>
                <option value="Active">🟢 Active</option>
                <option value="Work in Progress">🟡 Work in Progress</option>
                <option value="Unmaintained">🔴 Unmaintained</option>
                <option value="Planned">🔵 Planned</option>
            </select>
        </div>
        <div class="dc-field">
            <label for="sort-preset" class="dc-label">Sort by</label>
            <select id="sort-preset" onchange="sortDirectory()" class="dc-select">
                <option value="location" selected>Location</option>
                <option value="name">Name A–Z</option>
                <option value="status">Status</option>
            </select>
        </div>
    </div>
    <div class="dc-toggles">
        <div role="group" aria-labelledby="kind-label" class="dc-kinds">
            <span id="kind-label" class="dc-label dc-label--inline">Kind</span>
            {%- assign kinds = "city,municipality,province,region" | split: "," -%}
            {%- for kind in kinds %}
            <button type="button" class="kind-chip" data-kind="{{ kind }}" aria-pressed="false" onclick="toggleKind(this)">{{ kind | capitalize }}</button>
            {%- endfor %}
        </div>
        <div class="dc-checks">
            <label for="adoption-filter" class="dc-adoption">
                <input type="checkbox" id="adoption-filter" onchange="filterDirectory()" class="dc-adoption__input">
                <span>🤝 Open for adoption</span>
            </label>
            {%- comment -%}
              The Seeking funding filter (#498) only appears once an Entry carries
              the tag; until then it could only ever show an empty table. The
              script below treats a missing checkbox as unticked.
            {%- endcomment -%}
            {%- assign seeking_funding = false -%}
            {%- for l in site.data.lgus -%}
              {%- if l.funding_url and l.funding_url != "" -%}{%- assign seeking_funding = true -%}{%- break -%}{%- endif -%}
            {%- endfor -%}
            {%- if seeking_funding %}
            <label for="funding-filter" class="dc-adoption">
                <input type="checkbox" id="funding-filter" onchange="filterDirectory()" class="dc-adoption__input">
                <span>🌱 Seeking funding</span>
            </label>
            {%- endif %}
        </div>
    </div>
</div>

<div id="lgu-table-container" class="table-wrapper" markdown="1" tabindex="0" role="region" aria-label="LGU directory table">

| LGU                             | Domain                                                | Repository                                                                     | Socials                                                            | Status    | Maintainer/s                                                                           |
|---------------------------------|-------------------------------------------------------|--------------------------------------------------------------------------------|--------------------------------------------------------------------|-----------|----------------------------------------------------------------------------------------|
{%- comment -%}
Rendered in Location order (#448; CONTEXT.md, Sort Order): region rank, then
folded province, then level, then folded place. This must match byLocation()
in assets/js/directory-sort.js, which re-sorts by the data-* keys below.
Liquid's sort takes one key, so each Entry gets one composite string key,
fields joined by "!":
  0 region rank + 100 (so it compares as fixed-width text)
  1 folded province   2 level   3 folded place
  4 status rank       5 "Province · Region" line   6 index into lgus
"!" sorts below every folded character, so an empty province (a region row)
and a shorter name sort first. Fields 4 to 6 never decide the order: no two
Entries share fields 0 to 3. Fold = slugify "latin" with the hyphens removed,
the same result as fold() in scripts/lgu-name.js.
{%- endcomment -%}
{%- assign location_keys = "" | split: "" -%}
{%- for lgu in site.data.lgus -%}
  {%- case lgu.kind -%}
    {%- when "region" -%}{%- assign level = 0 -%}{%- assign where = "" -%}
    {%- when "province" -%}{%- assign level = 1 -%}{%- assign where = lgu.region -%}
    {%- else -%}{%- assign level = 2 -%}{%- assign where = lgu.province | append: " · " | append: lgu.region -%}
  {%- endcase -%}
  {%- if lgu.status contains "Active" -%}{%- assign status_rank = 0 -%}
  {%- elsif lgu.status contains "Work in Progress" -%}{%- assign status_rank = 1 -%}
  {%- elsif lgu.status contains "Planned" -%}{%- assign status_rank = 2 -%}
  {%- elsif lgu.status contains "Unmaintained" -%}{%- assign status_rank = 3 -%}
  {%- else -%}{%- assign status_rank = 4 -%}{%- endif -%}
  {%- assign province_key = lgu.province | slugify: "latin" | remove: "-" -%}
  {%- assign place_key = lgu.place | slugify: "latin" | remove: "-" -%}
  {%- capture key -%}{{ lgu.region_rank | plus: 100 }}!{{ province_key }}!{{ level }}!{{ place_key }}!{{ status_rank }}!{{ where }}!{{ forloop.index0 }}{%- endcapture -%}
  {%- assign location_keys = location_keys | push: key -%}
{%- endfor -%}
{%- assign location_keys = location_keys | sort %}
{% for key in location_keys %}{% assign key_parts = key | split: "!" %}{% assign i = key_parts[6] | plus: 0 %}{% assign lgu = site.data.lgus[i] %}| <span class="lgu-entry" data-region-rank="{{ key_parts[0] | minus: 100 }}" data-province="{{ key_parts[1] }}" data-level="{{ key_parts[2] }}" data-place="{{ key_parts[3] }}" data-status-rank="{{ key_parts[4] }}" data-region="{{ lgu.region | escape }}" data-kind="{{ lgu.kind }}"><span class="sr-only">{{ lgu.name }} </span><span aria-hidden="true"><span class="lgu-place">{% if lgu.kind == "province" %}{{ lgu.name }}{% else %}{{ lgu.place }}{% if lgu.kind == "city" %} City{% endif %}{% endif %}</span> {% if key_parts[5] != "" %}<span class="lgu-where">{{ key_parts[5] }}</span>{% endif %}</span></span> | {{ lgu.domain }}{% if lgu.funding_url and lgu.funding_url != "" %}<br><a class="lgu-tag lgu-tag-funding" href="{{ lgu.funding_url | escape }}" target="_blank" rel="noopener noreferrer">🌱 Seeking Funding</a>{% endif %} | {{ lgu.repo }}{% if lgu.repo_owner %}<br><span class="repo-activity" data-repo="{{ lgu.repo_owner }}/{{ lgu.repo_name }}"></span>{% endif %} | {% if lgu.socials and lgu.socials.size > 0 %}<span class="inline-flex items-center gap-3 flex-wrap">{% for s in lgu.socials %}{% include social-icon.html label=s.label url=s.url %}{% endfor %}</span>{% else %}-{% endif %} | {{ lgu.status }}{% if lgu.stale %}<br><span class="lgu-tag lgu-tag-stale">⚠️ Stale</span>{% endif %} | {% include maintainer-links.html maintainers=lgu.maintainers fallback=lgu.maintainer %}{% if lgu.open_for_adoption %}<br><span class="lgu-tag lgu-tag-adoption">🤝 Open for Adoption</span>{% endif %} |
{% endfor %}

</div>

<!-- Pagination Controls: a ruled row of count, page size and ghost buttons. -->
<div id="pagination-controls" class="not-prose dc-pagination">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <p class="m-0">
            Showing <span id="showing-start">0</span> to <span id="showing-end">0</span> of <span id="total-results">0</span> LGUs
        </p>
        <!-- One live region holding the whole sentence, so a screen reader
             announces the count once, not three spans in pieces. -->
        <p id="results-status" class="sr-only" aria-live="polite" aria-atomic="true"></p>
        <div class="flex items-center gap-2">
            <label for="items-per-page">Per page</label>
            <select id="items-per-page" onchange="updateItemsPerPage()" class="dc-select dc-select--sm">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
            </select>
        </div>
    </div>
    <div class="flex items-center gap-3">
        <button type="button" id="prev-btn" onclick="changePage(-1)" class="btn btn--ghost btn--sm">Previous</button>
        <button type="button" id="next-btn" onclick="changePage(1)" class="btn btn--ghost btn--sm">Next</button>
    </div>
</div>

<!-- No Results View: says so plainly and offers a one-click way to clear the filters. -->
<div id="no-results" class="not-prose hidden empty-state">
    <h3 class="empty-state__title">No LGUs found</h3>
    <p class="empty-state__body">No LGUs match your search and filters. Try a different keyword or LGU name, or clear the filters.</p>
    <button type="button" onclick="clearFilters()" class="btn btn--ghost">Clear all filters</button>
</div>

<!-- Status legend: reference content in a full-width tinted band (.band),
     Status and Secondary tags as ruled definition lists side by side. -->
<section class="band" aria-labelledby="status-legend">
<h2 id="status-legend">Status legend</h2>
<p class="measure">The directory is sorted by location by default (regions north to south, then province A–Z, each province's own portal before its cities and municipalities); use <strong>Sort by</strong> to list it by name or status instead.</p>
<div class="legend-grid not-prose">
<div>
<h3 class="legend__heading">Status</h3>
<dl class="legend">
<div class="legend__row"><dt>🟢 Active</dt><dd>Actively maintained with regular updates</dd></div>
<div class="legend__row"><dt>🟡 Work in Progress</dt><dd>Under development, not yet publicly launched</dd></div>
<div class="legend__row"><dt>🔴 Unmaintained</dt><dd>No longer being actively maintained</dd></div>
<div class="legend__row"><dt>🔵 Planned</dt><dd>Registered intent — development not yet started</dd></div>
</dl>
</div>
<div>
<h3 class="legend__heading">Secondary tags</h3>
<dl class="legend">
<div class="legend__row"><dt>⚠️ Stale</dt><dd>A <code>🔵 Planned</code> entry with no directory activity for over 30 days, or a <code>🟡 Work in Progress</code> entry whose check-ins went unanswered</dd></div>
<div class="legend__row"><dt>🤝 Open for Adoption</dt><dd>Anyone may take the entry on — as a takeover, or alongside the original maintainer. Appears on stale entries and on <code>🔴 Unmaintained</code> ones</dd></div>
<div class="legend__row"><dt>🌱 Seeking Funding</dt><dd>Under the portal link in the Domain column: the portal's Maintainers welcome support, and the tag links to its funding page. See the <a class="link" href="{{ '/funding' | relative_url }}">funding policy</a></dd></div>
</dl>
</div>
</div>
<div class="notes-columns not-prose">
<p><strong>Adopting an entry?</strong> Open a PR that updates the Maintainer/s column and removes the tags. A stale entry keeps its status — a <code>🔵 Planned</code> one changes only when the work actually starts. An <code>🔴 Unmaintained</code> entry takes the status that matches reality (<code>🟡 Work in Progress</code> or <code>🟢 Active</code>). Any discussion happens in that PR.</p>
<p>Tags are applied by Directory Maintainers during periodic reviews, never automatically — time since the last update is a prompt to look, not the only thing that decides it. Work in Progress entries are followed up in <a class="link" href="{{ '/contributing' | relative_url }}#check-ins">check-ins</a> and go stale only if those go unanswered. Only <code>🟢 Active</code> entries become <code>🔴 Unmaintained</code>.</p>
</div>
</section>

<!-- Getting started: the four steps as a numbered strip (.steps). -->
<section aria-labelledby="getting-started">
<h2 id="getting-started">Getting started</h2>
<p class="measure">Ready to build a transparency portal for your LGU? The short version is below; the full walkthrough is in <a class="link" href="{{ '/guide' | relative_url }}">How to Start Your Better LGU Portal</a>.</p>
<ol class="steps steps--4 not-prose" role="list">
<li><span class="steps__num" aria-hidden="true">01</span><h3 class="steps__title">Search the directory first</h3><p class="steps__body">If your LGU is already listed, contribute to that portal instead of starting a new one (<a class="link" href="{{ '/guide' | relative_url }}#step-1--search-the-directory-first">Guide, Step 1</a>).</p></li>
<li><span class="steps__num" aria-hidden="true">02</span><h3 class="steps__title">Register your intent</h3><p class="steps__body">Open a PR to add your LGU with a <code>🔵 Planned</code> status.</p></li>
<li><span class="steps__num" aria-hidden="true">03</span><h3 class="steps__title">Build</h3><p class="steps__body">Pick a <a class="link" href="{{ '/templates' | relative_url }}">community template</a>, set up your <code>better[lguname]</code> repo, gather public data, and deploy. A free host address works; a custom <code>better[lguname].org</code> domain is optional.</p></li>
<li><span class="steps__num" aria-hidden="true">04</span><h3 class="steps__title">Launch and maintain</h3><p class="steps__body">Update your entry to <code>🟢 Active</code> once live, and keep the data current.</p></li>
</ol>
<div class="callout not-prose"><p><strong>The directory coordinates; it doesn't own.</strong> Registration earns you first say, not exclusive rights. Shipping and maintaining keep your entry. See <a class="link" href="{{ '/contributing' | relative_url }}">Contributing</a> for the rules.</p></div>
</section>

<!-- Community templates as link cards (one destination each: the repo). Keep
     in step with the templates table in README.md and TEMPLATES.md on main. -->
<section aria-labelledby="community-templates">
<h2 id="community-templates">Community templates</h2>
<p class="measure">These templates are provided by the community to help you get started quickly.</p>
<ul class="card-grid not-prose" role="list">
<li><a class="card" href="https://github.com/BetterSolano/bettersolano"><span class="eyebrow">React + TypeScript</span><h3 class="card__title">Better Solano Starter</h3><p class="card__text">Starter template based on the BetterSolano implementation<span class="sr-only">, on GitHub</span></p></a></li>
<li><a class="card" href="https://github.com/BetterLosBanos/betterlb"><span class="eyebrow">React + TypeScript</span><h3 class="card__title">Better Los Baños Starter</h3><p class="card__text">Starter template based on the BetterLosBaños implementation<span class="sr-only">, on GitHub</span></p></a></li>
<li><a class="card" href="https://github.com/iyanski/betterlocalgov"><span class="eyebrow">React + TypeScript</span><h3 class="card__title">Better Local Gov</h3><p class="card__text">Local Government Website Starter Kit<span class="sr-only">, on GitHub</span></p></a></li>
</ul>
<p class="section-actions"><a class="arrow-link" href="{{ '/templates' | relative_url }}#contributing-a-template">Contribute a template {% include arrow-icon.html %}</a></p>
</section>

<!-- Contributing and License side by side from 1024px (.prose-columns). -->
<div class="prose-columns" markdown="1">
<div markdown="1">

## Contributing

See [Contributing](CONTRIBUTING.md) for how to add or update an LGU entry, contribute a template, or improve this directory.

</div>
<div markdown="1">

## License

Content in this repository is licensed under [CC BY 4.0](https://github.com/jmacj/better-lgu-directory/blob/main/LICENSE). Templates in linked repositories carry their own licenses.

</div>
</div>

<!-- Repository activity (#162) — fills in the "Updated N days ago" line under
     each row's GitHub link. See assets/js/repo-activity.js. -->
<script defer src="{{ '/assets/js/repo-activity.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

<script src="{{ '/assets/js/directory-sort.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script src="{{ '/assets/js/directory-url.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

<!-- Search, Filter, Sort and Pagination Script -->
<script>
let currentPage = 1;
let itemsPerPage = 10;
let visibleRows = [];

function updateItemsPerPage() {
    itemsPerPage = parseInt(document.getElementById("items-per-page").value);
    currentPage = 1;
    updatePage();
}

// Kind chips (#448): none pressed means every kind.
function toggleKind(chip) {
    chip.setAttribute("aria-pressed", chip.getAttribute("aria-pressed") === "true" ? "false" : "true");
    filterDirectory();
}

// Re-sorts the rows for the chosen preset, then re-applies the filters and
// search, which also returns to page 1 (#448).
function sortDirectory() {
    const tbody = document.querySelector("#lgu-table-container tbody");
    if (tbody && window.DirectorySort) {
        window.DirectorySort.applySort(tbody, document.getElementById("sort-preset").value);
    }
    filterDirectory();
}

// The Seeking funding checkbox, or null while no Entry seeks funding (#498).
// Missing means unticked, so a shared ?funding=1 link shows the whole
// directory and syncUrl() drops the parameter.
function fundingFilter() {
    return document.getElementById("funding-filter");
}

// The controls' state, as directory-url.js reads and writes it (#456).
function readControls() {
    return {
        q: document.getElementById("lgu-search").value,
        status: document.getElementById("status-filter").value,
        region: document.getElementById("region-filter").value,
        kinds: Array.from(document.querySelectorAll('.kind-chip[aria-pressed="true"]')).map(chip => chip.dataset.kind),
        adoption: document.getElementById("adoption-filter").checked,
        funding: fundingFilter() ? fundingFilter().checked : false,
        sort: document.getElementById("sort-preset").value,
    };
}

function applyControls(state) {
    document.getElementById("lgu-search").value = state.q;
    document.getElementById("status-filter").value = state.status;
    document.getElementById("region-filter").value = state.region;
    document.querySelectorAll(".kind-chip").forEach(chip => {
        chip.setAttribute("aria-pressed", state.kinds.includes(chip.dataset.kind) ? "true" : "false");
    });
    document.getElementById("adoption-filter").checked = state.adoption;
    if (fundingFilter()) fundingFilter().checked = state.funding;
    document.getElementById("sort-preset").value = state.sort;
}

// Keeps the query string in step with the controls (#456). replaceState, not
// pushState, so Back leaves the page instead of undoing each change. Only the
// directory's own parameters are rewritten; others (utm_*, fbclid, ...) are
// kept. The first render runs this too, so an opened link is tidied at once.
function syncUrl() {
    if (!window.DirectoryUrl) return;
    const url = location.pathname + window.DirectoryUrl.rewrite(location.search, readControls()) + location.hash;
    if (url === location.pathname + location.search + location.hash) return;
    try {
        history.replaceState(history.state, "", url);
    } catch (e) {
        // Safari throws a SecurityError past ~100 calls in 10 s (fast
        // typing); the view still works, the URL just lags.
    }
}

// Clears search and filters; keeps the sort.
function clearFilters() {
    const cleared = { q: "", status: "", region: "", kinds: [], adoption: false, funding: false };
    applyControls(Object.assign(cleared, { sort: document.getElementById("sort-preset").value }));
    filterDirectory();
}

function filterDirectory() {
    const searchText = document.getElementById("lgu-search").value.toUpperCase();
    const statusFilter = document.getElementById("status-filter").value.toUpperCase();
    const regionFilter = document.getElementById("region-filter").value;
    const kinds = Array.from(document.querySelectorAll('.kind-chip[aria-pressed="true"]')).map(chip => chip.dataset.kind);
    const adoptionOnly = document.getElementById("adoption-filter").checked;
    const fundingOnly = fundingFilter() ? fundingFilter().checked : false;
    const container = document.getElementById("lgu-table-container");
    const table = container.getElementsByTagName("table")[0];
    const tr = container.getElementsByTagName("tr");
    const noResults = document.getElementById("no-results");
    const pagination = document.getElementById("pagination-controls");

    syncUrl();
    visibleRows = [];
    
    // Start from i=1 to skip header row
    for (let i = 1; i < tr.length; i++) {
        const td = tr[i].getElementsByTagName("td");
        if (td.length === 0) continue;

        const statusText = td[4].textContent.toUpperCase();
        const statusMatch = statusFilter === "" || statusText.includes(statusFilter);

        // The 🤝 Open for Adoption tag is rendered in the Maintainer/s cell.
        const adoptionMatch = !adoptionOnly || td[5].textContent.toUpperCase().includes("OPEN FOR ADOPTION");

        // Region and kind come from the build's data-* keys (#448).
        const entry = td[0].querySelector(".lgu-entry").dataset;
        const regionMatch = regionFilter === "" || entry.region === regionFilter;
        const kindMatch = kinds.length === 0 || kinds.includes(entry.kind);
        // The 🌱 Seeking Funding badge is rendered beside the portal link in
        // the Domain cell, never the LGU cell (#498).
        const fundingMatch = !fundingOnly || td[1].querySelector(".lgu-tag-funding") !== null;
        const filterMatch = statusMatch && adoptionMatch && fundingMatch && regionMatch && kindMatch;

        // The LGU cell's text holds the full name, place, province and
        // region, so search matches all of them.
        let searchMatch = false;
        if (filterMatch) {
            for (let j = 0; j < td.length; j++) {
                const txtValue = td[j].textContent || td[j].innerText;
                if (txtValue.toUpperCase().indexOf(searchText) > -1) {
                    searchMatch = true;
                    break;
                }
            }
        }

        if (filterMatch && searchMatch) {
            visibleRows.push(tr[i]);
        }
        tr[i].style.display = "none"; // Hide all rows initially
    }

    if (visibleRows.length === 0) {
        if (table) table.style.display = "none";
        noResults.classList.remove("hidden");
        document.getElementById("results-status").textContent = "No LGUs found";
        pagination.classList.add("hidden");
    } else {
        if (table) table.style.display = "";
        noResults.classList.add("hidden");
        pagination.classList.remove("hidden");
        currentPage = 1;
        updatePage();
    }
}

function updatePage() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    // Reset all visible rows to hidden first (they might have been shown from previous page)
    visibleRows.forEach(row => row.style.display = "none");

    // Show rows for current page
    for (let i = start; i < end && i < visibleRows.length; i++) {
        visibleRows[i].style.display = "";
    }

    // Update pagination info
    document.getElementById("showing-start").textContent = visibleRows.length > 0 ? start + 1 : 0;
    document.getElementById("showing-end").textContent = Math.min(end, visibleRows.length);
    document.getElementById("total-results").textContent = visibleRows.length;
    document.getElementById("results-status").textContent =
        "Showing " + (visibleRows.length > 0 ? start + 1 : 0) + " to " + Math.min(end, visibleRows.length) +
        " of " + visibleRows.length + " LGUs";

    // Update button states
    document.getElementById("prev-btn").disabled = currentPage === 1;
    document.getElementById("next-btn").disabled = end >= visibleRows.length;
}

function changePage(delta) {
    currentPage += delta;
    updatePage();
    // Scroll to table top on page change
    document.getElementById("lgu-table-container").scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize
// A view in the query string sets the controls first (#456); an invalid
// value leaves its control at the default. The URL wins over any form state
// the browser restored, since every change was already written to it.
// The build renders Location order, so any other preset re-sorts.
document.addEventListener("DOMContentLoaded", function() {
    if (window.DirectoryUrl) {
        const regions = Array.from(document.getElementById("region-filter").options)
            .map(option => option.value)
            .filter(Boolean);
        applyControls(window.DirectoryUrl.parse(location.search, { regions: regions }));
    }
    if (document.getElementById("sort-preset").value !== "location") {
        sortDirectory();
    } else {
        filterDirectory();
    }
});
</script>
