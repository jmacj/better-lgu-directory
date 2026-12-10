---
layout: default
title: BetterGov.ph — LGU Budget Transparency Portal Directory
permalink: /budget
container: page
---
<!-- Page intro beside a "Get involved" panel (.intro in assets/css/style.css). -->
<div class="intro" markdown="1">
<div class="intro__main" markdown="1">

A community-maintained directory of **budget transparency portals** for Philippine LGUs — sites that show citizens every budget project for one province, city, or municipality, built on the public [BetterGov.ph Budget API](https://budget.bettergov.ph/docs) behind the national [budget.bettergov.ph](https://budget.bettergov.ph).

A budget portal is either part of an LGU's [Better LGU portal]({{ '/' | relative_url }}) or a site of its own. Every portal listed here is live — check this table before you build, so you can contribute to an existing one instead of publishing a second.

</div>
<aside class="intro__aside not-prose" aria-label="Get involved">
<p class="eyebrow">Get involved</p>
<ul class="intro__links" role="list">
<li><a class="arrow-link" href="{{ '/contributing' | relative_url }}#adding-a-budget-portal">Add your budget portal {% include arrow-icon.html %}</a></li>
<li><a class="arrow-link" href="{{ '/budget-guide' | relative_url }}">Start a budget portal {% include arrow-icon.html %}</a></li>
<li><a class="arrow-link" href="{{ '/budget-templates' | relative_url }}">Budget portal templates {% include arrow-icon.html %}</a></li>
<li><a class="arrow-link" href="https://budget.bettergov.ph/docs">BetterGov.ph Budget API {% include arrow-icon.html %}</a></li>
</ul>
</aside>
</div>

## Directory {#directory-table}

<!-- Same controls as the LGU directory (.directory-controls in
     assets/css/style.css): a big search field and a flat filter above the table. -->
<div class="not-prose directory-controls">
    <div class="dc-search">
        <svg class="dc-search__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
        </svg>
        <label for="budget-search" class="sr-only">Search budget portals by LGU, portal or maintainer</label>
        <input type="search" id="budget-search" oninput="filterBudget()" placeholder="Try: Catanduanes" autocomplete="off" class="dc-search__input">
    </div>
    <div class="dc-fields">
        <div class="dc-field">
            <label for="type-filter" class="dc-label">Type</label>
            <select id="type-filter" onchange="filterBudget()" class="dc-select">
                <option value="">All types</option>
                <option value="Integrated">🧩 Integrated</option>
                <option value="Standalone">🏛️ Standalone</option>
            </select>
        </div>
    </div>
</div>

<div id="budget-table-container" class="table-wrapper" markdown="1" tabindex="0" role="region" aria-label="Budget portals table">

| LGU | Budget Portal | Type | Better LGU Portal | Repository | Maintainer/s |
|-----|---------------|------|-------------------|------------|--------------|
{% for p in site.data.budget_portals %}| {{ p.name }} | {{ p.portal }} | {{ p.type }} | {{ p.parent_domain | default: "-" }} | {{ p.repo }}{% if p.repo_owner %}<br><span class="repo-activity" data-repo="{{ p.repo_owner }}/{{ p.repo_name }}"></span>{% endif %} | {% include maintainer-links.html maintainers=p.maintainers fallback=p.maintainer %} |
{% endfor %}

</div>

<div id="budget-no-results" class="not-prose hidden empty-state">
    <h3 class="empty-state__title">No budget portals found</h3>
    <p class="empty-state__body">No budget portals match your search and filter.</p>
    <button type="button" onclick="clearBudgetFilters()" class="btn btn--ghost">Clear all filters</button>
</div>

<p class="not-prose dc-pagination" aria-live="polite" aria-atomic="true">
    <span>Showing <strong id="budget-count">{{ site.data.budget_portals | size }}</strong> of <strong>{{ site.data.budget_portals | size }}</strong> budget portals.</span>
</p>

<!-- Portal types as two information panels (.panel-grid). -->
<section aria-labelledby="portal-types">
<h2 id="portal-types">Portal types</h2>
<div class="panel-grid not-prose">
<div class="panel"><p class="eyebrow">🧩 Integrated</p><h3 class="panel__title">Part of the LGU's Better LGU portal</h3><p class="panel__text">A subdomain (<code>budget.betterlb.org</code>) or a path (<code>bettercatanduanes.org/transparency</code>) of an existing Better LGU portal.</p></div>
<div class="panel"><p class="eyebrow">🏛️ Standalone</p><h3 class="panel__title">A budget portal on its own</h3><p class="panel__text">No Better LGU portal behind it (<code>bettersilang.org</code>).</p></div>
</div>
</section>

<!-- Getting started: the three steps as a numbered strip (.steps), the next
     step and the note on amounts as side-by-side notes below it. -->
<section aria-labelledby="getting-started">
<h2 id="getting-started">Getting started</h2>
<p class="measure">Your province, city, or town can have one too — free, open source, and no server or database to run. Three steps, no advance registration:</p>
<ol class="steps steps--3 not-prose" role="list">
<li><span class="steps__num" aria-hidden="true">01</span><h3 class="steps__title">Fork</h3><p class="steps__body">Fork the <a class="link" href="https://github.com/bettergovph/transparency-portal">official template</a> on GitHub.</p></li>
<li><span class="steps__num" aria-hidden="true">02</span><h3 class="steps__title">Run setup</h3><p class="steps__body">Run <code>npm run setup</code> and pick your LGU.</p></li>
<li><span class="steps__num" aria-hidden="true">03</span><h3 class="steps__title">Deploy</h3><p class="steps__body">Deploy it to Cloudflare, Vercel, or Netlify.</p></li>
</ol>
<div class="notes-columns not-prose">
<p>Then send us the link by <a class="link" href="{{ '/contributing' | relative_url }}#adding-a-budget-portal">adding it to this directory</a>. The full walkthrough is in <a class="link" href="{{ '/budget-guide' | relative_url }}"><strong>How to Start Your Budget Transparency Portal</strong></a>; other starting points are in <a class="link" href="{{ '/budget-templates' | relative_url }}">Budget Portal Templates</a>.</p>
<p>Amounts on these portals are as published in the 2027 NEP and House Bill 10858, not spending. A project found in only one version is a candidate to check, not a finding.</p>
</div>
</section>

<script defer src="{{ '/assets/js/repo-activity.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

<script>
function filterBudget() {
    const search = document.getElementById("budget-search").value.toUpperCase();
    const type = document.getElementById("type-filter").value.toUpperCase();
    const container = document.getElementById("budget-table-container");
    const rows = container.querySelectorAll("tbody tr");
    let shown = 0;

    rows.forEach(function (row) {
        const td = row.getElementsByTagName("td");
        // Column order: LGU, Budget Portal, Type, Better LGU Portal, Repository, Maintainer/s
        const typeMatch = type === "" || td[2].textContent.toUpperCase().includes(type);
        const searchMatch = search === "" || row.textContent.toUpperCase().includes(search);
        const visible = typeMatch && searchMatch;
        row.style.display = visible ? "" : "none";
        if (visible) shown++;
    });

    container.style.display = shown === 0 ? "none" : "";
    document.getElementById("budget-no-results").classList.toggle("hidden", shown !== 0);
    document.getElementById("budget-count").textContent = shown;
}

// The empty result's one-click way back: clears the search and the type.
function clearBudgetFilters() {
    document.getElementById("budget-search").value = "";
    document.getElementById("type-filter").value = "";
    filterBudget();
}
</script>
