---
layout: default
title: Changelog
---
# Changelog

What changed in the BetterGov.ph LGU Directory, month by month. On the website this page is [Latest Updates](https://lgu.bettergov.ph/changelog).

Each month is a **Release**, named after the month it covers (`2026.11`, in Manila time). When a month brings new features, rule changes or fixes, its Release describes them. Every Release lists its **Directory changes**: the Entries that were added, changed status, opened for adoption, were adopted, updated or removed, and the Budget Portals added or removed, each linked to the pull request that made the change. Directory changes are generated from the history of `README.md` and `BUDGET.md`, never written by hand. The current month is marked **In progress** and fills up as changes go live; early the next month, a Directory Maintainer closes it.

The layout is loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with two departures: Releases are named by month instead of by version number, and there is no "Unreleased" section, because the In progress month plays that role.

> [!NOTE]
> Directory Maintainers update this file. Contributors are asked **not** to edit `CHANGELOG.md` in their pull requests.

## [2026.12] - In progress

### Added
- **A new look**: the website follows the BetterGov.ph design system: its colours, Inter and JetBrains Mono type, components and accessibility rules, with every colour pair passing WCAG AA contrast. Nothing about the directory itself changed ([#512](https://github.com/jmacj/better-lgu-directory/issues/512)).

### Changed
- **Latest Updates is organised by month**: each month is a Release named after it (`2026.12`), and the current month is shown In progress, filling up as changes go live. Every Release lists its Directory changes, such as new Entries, status changes and adoptions, generated from the directory's history and linked to the pull request behind each one ([#597](https://github.com/jmacj/better-lgu-directory/issues/597)).
- **Collisions are first come, first served**: when two builders register the same LGU, the earlier registration keeps the row unless the builders agree otherwise, or the Entry becomes open for adoption. The 30-day deadline is gone ([#562](https://github.com/jmacj/better-lgu-directory/issues/562)).
- **Budget Portal names are checked before merge**: pull request triage gives Budget Portal rows the same LGU name warnings as Entries, so a bad name no longer stops the website sync after it's merged ([#568](https://github.com/jmacj/better-lgu-directory/issues/568)).

### Fixed
- Re-running pull request labelling by hand for several pull requests at once labelled none of them ([#551](https://github.com/jmacj/better-lgu-directory/issues/551)).

### For contributors
- A collision no longer has a deadline. Talk it through with the other builder in a Discussion or the pull request; the pull request stays open until it's resolved ([#562](https://github.com/jmacj/better-lgu-directory/issues/562)).
- A pull request that adds or changes a Budget Portal row now gets LGU name warnings in its triage comment. They never block a merge, but fix them before review ([#568](https://github.com/jmacj/better-lgu-directory/issues/568)).

<!-- OPEN_RELEASE_DIRECTORY_CHANGES -->

### Directory changes

This month's Directory changes are written here when it closes. Until then, they're on [Latest Updates](https://lgu.bettergov.ph/changelog).

<!-- /OPEN_RELEASE_DIRECTORY_CHANGES -->

## [2026.11] - 2026-11-30

### Added
- **Budget Portal Directory**: a second directory, at [lgu.bettergov.ph/budget](https://lgu.bettergov.ph/budget), for LGU budget transparency portals built on the BetterGov.ph Budget API, with search and a Type filter. Each portal is part of a Better LGU portal (🧩 Integrated) or stands alone (🏛️ Standalone), and is listed once it's live. A step-by-step guide and a templates list help you start one ([#370](https://github.com/jmacj/better-lgu-directory/issues/370), [#371](https://github.com/jmacj/better-lgu-directory/issues/371)).
- **Maintainer Profiles**: Maintainers can publish a short profile saying how they like to be contacted and what they're open to. Profiles are listed at [/maintainers/](https://lgu.bettergov.ph/maintainers/), and a Maintainer's name in the directory links to their profile when they have one ([#426](https://github.com/jmacj/better-lgu-directory/issues/426), [#428](https://github.com/jmacj/better-lgu-directory/issues/428), [#432](https://github.com/jmacj/better-lgu-directory/issues/432), [#435](https://github.com/jmacj/better-lgu-directory/issues/435)).
- **Privacy notice**: a [privacy page](https://lgu.bettergov.ph/privacy) explains what the directory publishes, how to ask to be removed, and which third parties the website loads ([#428](https://github.com/jmacj/better-lgu-directory/issues/428), [#432](https://github.com/jmacj/better-lgu-directory/issues/432)).
- **Search, sort and filter the directory**: sort by location, name or status; filter by region, status and kind of LGU (city, municipality, province or region); all in one panel. The view is kept in the address bar, so you can bookmark or share it ([#448](https://github.com/jmacj/better-lgu-directory/issues/448), [#454](https://github.com/jmacj/better-lgu-directory/issues/454), [#456](https://github.com/jmacj/better-lgu-directory/issues/456), [#458](https://github.com/jmacj/better-lgu-directory/issues/458), [#492](https://github.com/jmacj/better-lgu-directory/issues/492)).
- **Funding policy**: [FUNDING.md](https://lgu.bettergov.ph/funding) sets out how money works around the directory. Support goes straight to portals and their Maintainers, never through the directory, and never from candidates, parties, campaigns or the LGU's own elected officials and their families. A live portal can show a 🌱 Seeking Funding badge linking to its own funding page, and the directory gains a filter for them ([#499](https://github.com/jmacj/better-lgu-directory/issues/499), [#500](https://github.com/jmacj/better-lgu-directory/issues/500), [#503](https://github.com/jmacj/better-lgu-directory/issues/503)).
- **Tests on every pull request**: the directory's scripts are tested on each pull request before it's merged ([#516](https://github.com/jmacj/better-lgu-directory/issues/516)).

### Changed
- **One way to write an LGU's name**: every LGU in the directory and the Budget Portal Directory follows one format, checked against the PSA's list of LGUs: `Calauan, Laguna`, `Bacolod City, Negros Occidental`, `Aklan Province`, or a region's name. Both lists are sorted A–Z by place. City and Province now show in the website's directory rows ([#452](https://github.com/jmacj/better-lgu-directory/issues/452), [#457](https://github.com/jmacj/better-lgu-directory/issues/457), [#464](https://github.com/jmacj/better-lgu-directory/issues/464), [#465](https://github.com/jmacj/better-lgu-directory/issues/465)).
- **New rules for quiet and abandoned Entries**: a 🟡 Work in Progress Entry whose Maintainers miss two Check-ins goes ⚠️ Stale and opens for adoption, like a quiet 🔵 Planned one. A live portal that stops being maintained becomes 🔴 Unmaintained and opens for adoption. The website's legend and Getting Started steps match ([#490](https://github.com/jmacj/better-lgu-directory/issues/490), [#491](https://github.com/jmacj/better-lgu-directory/issues/491)).
- **Lowercase website addresses**: pages live at addresses like `/budget`, `/guide` and `/changelog`; the old uppercase ones redirect ([#437](https://github.com/jmacj/better-lgu-directory/issues/437), [#438](https://github.com/jmacj/better-lgu-directory/issues/438)).
- **A custom domain is optional**: a portal can launch on its host's free address and add a domain later ([#496](https://github.com/jmacj/better-lgu-directory/issues/496), [#497](https://github.com/jmacj/better-lgu-directory/issues/497)).
- **Templates must be GitHub template repositories**: community templates are listed only if they're public and marked as a template repository ([#395](https://github.com/jmacj/better-lgu-directory/issues/395)).

### Fixed
- The website failed to build for a few hours after Maintainer Profiles landed ([#433](https://github.com/jmacj/better-lgu-directory/issues/433)).
- Links to files that only exist in the repository now go to GitHub instead of a missing page ([#443](https://github.com/jmacj/better-lgu-directory/issues/443), [#444](https://github.com/jmacj/better-lgu-directory/issues/444)), and the site's own address is set to lgu.bettergov.ph ([#439](https://github.com/jmacj/better-lgu-directory/issues/439)).
- The home page no longer scrolls sideways on phones ([#463](https://github.com/jmacj/better-lgu-directory/issues/463)), the mobile menu no longer flashes open as the page loads ([#467](https://github.com/jmacj/better-lgu-directory/issues/467)), and the Logo band no longer stays blank until the mouse moves ([#468](https://github.com/jmacj/better-lgu-directory/issues/468)).
- The link to all Maintainer Profiles moved to the end of a profile page ([#445](https://github.com/jmacj/better-lgu-directory/issues/445)).

### For contributors
- **Name your LGU in the one format**: `<Place>, <Province>` for a municipality, `<Place> City, <Province>` for any city, `<Province> Province`, or the region's PSGC name; NCR uses `Metro Manila` as its province. Add your row in A–Z order by place. Triage warns when a name or its position is off. See "Naming Your LGU" in CONTRIBUTING.md ([#452](https://github.com/jmacj/better-lgu-directory/issues/452)).
- **Check-ins**: Maintainers of a 🟡 Work in Progress Entry are asked to check in; two missed Check-ins make the Entry ⚠️ Stale and open for adoption ([#490](https://github.com/jmacj/better-lgu-directory/issues/490)).
- **🔴 Unmaintained Entries** can be adopted: open a pull request that replaces or joins the listed Maintainers ([#490](https://github.com/jmacj/better-lgu-directory/issues/490)).
- **Seeking Funding**: a 🟢 Active or deployed 🟡 Work in Progress Entry can add `[🌱 Seeking Funding](https://your-portal/funding)` as a second line in its Domain cell, linking to a page on the portal's own site. Read FUNDING.md first ([#499](https://github.com/jmacj/better-lgu-directory/issues/499)).
- **Maintainer Profiles**: add `maintainers/<your-github-handle>.md` from the template, in a pull request you open yourself ([#428](https://github.com/jmacj/better-lgu-directory/issues/428)).
- **Budget Portals**: add yours to `BUDGET.md` once it's live ([#370](https://github.com/jmacj/better-lgu-directory/issues/370)).

### Directory changes

At month end: 189 Entries, 84 🟢 Active, 34 Budget Portals.

**Status changes**

- Bagac, Bataan: 🔵 Planned → 🟢 Active ([#403](https://github.com/jmacj/better-lgu-directory/pull/403))
- Biñan City, Laguna: 🔵 Planned → 🟡 Work in Progress ([#380](https://github.com/jmacj/better-lgu-directory/pull/380)) → 🟢 Active ([#430](https://github.com/jmacj/better-lgu-directory/pull/430))
- Binangonan, Rizal: 🟡 Work in Progress → 🟢 Active ([#354](https://github.com/jmacj/better-lgu-directory/pull/354))
- Bulakan, Bulacan: 🟡 Work in Progress → 🟢 Active ([#420](https://github.com/jmacj/better-lgu-directory/pull/420))
- Cavinti, Laguna: 🟡 Work in Progress → 🟢 Active ([#341](https://github.com/jmacj/better-lgu-directory/pull/341))
- Dagupan City, Pangasinan: 🔵 Planned → 🟡 Work in Progress ([#405](https://github.com/jmacj/better-lgu-directory/pull/405))
- General Mariano Alvarez, Cavite: 🔵 Planned → 🟡 Work in Progress ([#387](https://github.com/jmacj/better-lgu-directory/pull/387))
- Manila City, Metro Manila: 🟡 Work in Progress → 🟢 Active ([#471](https://github.com/jmacj/better-lgu-directory/pull/471))
- Marawi City, Lanao del Sur: 🔵 Planned → 🟡 Work in Progress ([#377](https://github.com/jmacj/better-lgu-directory/pull/377))
- Ramon, Isabela: 🟡 Work in Progress → 🟢 Active ([#385](https://github.com/jmacj/better-lgu-directory/pull/385))
- San Jose City, Nueva Ecija: 🔵 Planned → 🟡 Work in Progress ([#414](https://github.com/jmacj/better-lgu-directory/pull/414))
- San Pedro City, Laguna: 🟡 Work in Progress → 🟢 Active ([#431](https://github.com/jmacj/better-lgu-directory/pull/431))
- Surallah, South Cotabato: 🔵 Planned → 🟢 Active ([#384](https://github.com/jmacj/better-lgu-directory/pull/384))
- Taguig City, Metro Manila: 🔵 Planned → 🟡 Work in Progress ([#383](https://github.com/jmacj/better-lgu-directory/pull/383))
- Tanza, Cavite: 🟡 Work in Progress → 🟢 Active ([#515](https://github.com/jmacj/better-lgu-directory/pull/515))
- Valenzuela City, Metro Manila: 🔵 Planned → 🟡 Work in Progress ([#393](https://github.com/jmacj/better-lgu-directory/pull/393))

**Now 🤝 Open for Adoption**

- Butuan City, Agusan del Norte: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- Claver, Surigao del Norte: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- Midsayap, Cotabato: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- Minalabac, Camarines Sur: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- Paombong, Bulacan: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- Quezon City, Metro Manila: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- Samal, Bataan: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- San Mariano, Isabela: alongside ⚠️ Stale ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))

<details markdown="1"><summary>New Entries (52)</summary>

- Alcala, Pangasinan: 🟢 Active ([#495](https://github.com/jmacj/better-lgu-directory/pull/495))
- Angono, Rizal: 🟡 Work in Progress ([#391](https://github.com/jmacj/better-lgu-directory/pull/391))
- Antipolo City, Rizal: 🔵 Planned ([#425](https://github.com/jmacj/better-lgu-directory/pull/425))
- Antique Province: 🔵 Planned ([#525](https://github.com/jmacj/better-lgu-directory/pull/525))
- Baao, Camarines Sur: 🔵 Planned ([#406](https://github.com/jmacj/better-lgu-directory/pull/406))
- Bagabag, Nueva Vizcaya: 🟢 Active ([#409](https://github.com/jmacj/better-lgu-directory/pull/409))
- Batangas City, Batangas: 🟡 Work in Progress ([#388](https://github.com/jmacj/better-lgu-directory/pull/388), [#460](https://github.com/jmacj/better-lgu-directory/pull/460))
- Bauan, Batangas: 🟡 Work in Progress ([#358](https://github.com/jmacj/better-lgu-directory/pull/358))
- Bayombong, Nueva Vizcaya: 🟡 Work in Progress ([#335](https://github.com/jmacj/better-lgu-directory/pull/335))
- Bogo City, Cebu: 🟡 Work in Progress ([#528](https://github.com/jmacj/better-lgu-directory/pull/528))
- Botolan, Zambales: 🟡 Work in Progress ([#412](https://github.com/jmacj/better-lgu-directory/pull/412))
- Bukidnon Province: 🟢 Active ([#346](https://github.com/jmacj/better-lgu-directory/pull/346))
- Camaligan, Camarines Sur: 🟡 Work in Progress ([#521](https://github.com/jmacj/better-lgu-directory/pull/521))
- Candaba, Pampanga: 🟡 Work in Progress ([#419](https://github.com/jmacj/better-lgu-directory/pull/419))
- Carmona City, Cavite: 🟢 Active ([#361](https://github.com/jmacj/better-lgu-directory/pull/361), [#452](https://github.com/jmacj/better-lgu-directory/pull/452), [#459](https://github.com/jmacj/better-lgu-directory/pull/459))
- Catanduanes Province: 🟢 Active ([#337](https://github.com/jmacj/better-lgu-directory/pull/337))
- Catarman, Northern Samar: 🟢 Active ([#422](https://github.com/jmacj/better-lgu-directory/pull/422))
- Concepcion, Romblon: 🟢 Active ([#504](https://github.com/jmacj/better-lgu-directory/pull/504), [#513](https://github.com/jmacj/better-lgu-directory/pull/513))
- Concepcion, Tarlac: 🔵 Planned ([#474](https://github.com/jmacj/better-lgu-directory/pull/474))
- Corella, Bohol: 🟢 Active ([#415](https://github.com/jmacj/better-lgu-directory/pull/415), [#466](https://github.com/jmacj/better-lgu-directory/pull/466))
- Gloria, Oriental Mindoro: 🔵 Planned ([#514](https://github.com/jmacj/better-lgu-directory/pull/514))
- Ibaan, Batangas: 🟡 Work in Progress ([#518](https://github.com/jmacj/better-lgu-directory/pull/518))
- Ilocos Norte Province: 🟡 Work in Progress ([#345](https://github.com/jmacj/better-lgu-directory/pull/345))
- Iriga City, Camarines Sur: 🟢 Active ([#362](https://github.com/jmacj/better-lgu-directory/pull/362), [#452](https://github.com/jmacj/better-lgu-directory/pull/452))
- Leganes, Iloilo: 🟡 Work in Progress ([#470](https://github.com/jmacj/better-lgu-directory/pull/470))
- Lingayen, Pangasinan: 🔵 Planned ([#356](https://github.com/jmacj/better-lgu-directory/pull/356))
- Lipa City, Batangas: 🟡 Work in Progress ([#462](https://github.com/jmacj/better-lgu-directory/pull/462))
- Llanera, Nueva Ecija: 🔵 Planned ([#321](https://github.com/jmacj/better-lgu-directory/pull/321))
- Lopez, Quezon: 🟡 Work in Progress ([#349](https://github.com/jmacj/better-lgu-directory/pull/349))
- Lumban, Laguna: 🔵 Planned ([#295](https://github.com/jmacj/better-lgu-directory/pull/295))
- Magallanes, Sorsogon: 🔵 Planned ([#411](https://github.com/jmacj/better-lgu-directory/pull/411))
- Malaybalay City, Bukidnon: 🟢 Active ([#408](https://github.com/jmacj/better-lgu-directory/pull/408))
- Mandaluyong City, Metro Manila: 🟡 Work in Progress ([#508](https://github.com/jmacj/better-lgu-directory/pull/508), [#510](https://github.com/jmacj/better-lgu-directory/pull/510))
- Marinduque Province: 🟢 Active ([#369](https://github.com/jmacj/better-lgu-directory/pull/369), [#475](https://github.com/jmacj/better-lgu-directory/pull/475))
- Miagao, Iloilo: 🟢 Active ([#407](https://github.com/jmacj/better-lgu-directory/pull/407))
- Obando, Bulacan: 🟢 Active ([#331](https://github.com/jmacj/better-lgu-directory/pull/331))
- Ocampo, Camarines Sur: 🟢 Active ([#390](https://github.com/jmacj/better-lgu-directory/pull/390), [#494](https://github.com/jmacj/better-lgu-directory/pull/494), [#507](https://github.com/jmacj/better-lgu-directory/pull/507))
- Oriental Mindoro Province: 🟢 Active ([#397](https://github.com/jmacj/better-lgu-directory/pull/397), [#410](https://github.com/jmacj/better-lgu-directory/pull/410), [#418](https://github.com/jmacj/better-lgu-directory/pull/418))
- Palo, Leyte: 🟡 Work in Progress ([#359](https://github.com/jmacj/better-lgu-directory/pull/359), [#416](https://github.com/jmacj/better-lgu-directory/pull/416))
- Panabo City, Davao del Norte: 🟡 Work in Progress ([#325](https://github.com/jmacj/better-lgu-directory/pull/325), [#452](https://github.com/jmacj/better-lgu-directory/pull/452))
- Pangasinan Province: 🟡 Work in Progress ([#366](https://github.com/jmacj/better-lgu-directory/pull/366))
- Rosales, Pangasinan: 🟢 Active ([#317](https://github.com/jmacj/better-lgu-directory/pull/317), [#523](https://github.com/jmacj/better-lgu-directory/pull/523))
- San Jose, Occidental Mindoro: 🟡 Work in Progress ([#478](https://github.com/jmacj/better-lgu-directory/pull/478))
- San Jose del Monte City, Bulacan: 🟡 Work in Progress ([#338](https://github.com/jmacj/better-lgu-directory/pull/338), [#452](https://github.com/jmacj/better-lgu-directory/pull/452))
- Santo Domingo, Ilocos Sur: 🔵 Planned ([#423](https://github.com/jmacj/better-lgu-directory/pull/423))
- Santo Niño, Cagayan: 🟢 Active ([#473](https://github.com/jmacj/better-lgu-directory/pull/473), [#527](https://github.com/jmacj/better-lgu-directory/pull/527))
- Siquijor Province: 🟢 Active ([#340](https://github.com/jmacj/better-lgu-directory/pull/340), [#461](https://github.com/jmacj/better-lgu-directory/pull/461))
- Taal, Batangas: 🟢 Active ([#404](https://github.com/jmacj/better-lgu-directory/pull/404), [#472](https://github.com/jmacj/better-lgu-directory/pull/472))
- Talavera, Nueva Ecija: 🟡 Work in Progress ([#382](https://github.com/jmacj/better-lgu-directory/pull/382))
- Tayabas City, Quezon: 🔵 Planned ([#352](https://github.com/jmacj/better-lgu-directory/pull/352), [1bb3141](https://github.com/jmacj/better-lgu-directory/commit/1bb314114ff0590cc0181b2247b8684f9907deeb), [#493](https://github.com/jmacj/better-lgu-directory/pull/493))
- Urdaneta City, Pangasinan: 🟡 Work in Progress ([#339](https://github.com/jmacj/better-lgu-directory/pull/339))
- Villasis, Pangasinan: 🔵 Planned ([#318](https://github.com/jmacj/better-lgu-directory/pull/318))

</details>

<details markdown="1"><summary>Other updates (21)</summary>

- Bagac, Bataan: link ([#403](https://github.com/jmacj/better-lgu-directory/pull/403))
- Biñan City, Laguna: Maintainer/s ([#380](https://github.com/jmacj/better-lgu-directory/pull/380))
- Biñan City, Laguna: link, repository, Maintainer/s ([#430](https://github.com/jmacj/better-lgu-directory/pull/430))
- Binangonan, Rizal: link ([#354](https://github.com/jmacj/better-lgu-directory/pull/354))
- Bulakan, Bulacan: link ([#420](https://github.com/jmacj/better-lgu-directory/pull/420))
- Cavinti, Laguna: link ([#341](https://github.com/jmacj/better-lgu-directory/pull/341))
- General Mariano Alvarez, Cavite: repository ([#387](https://github.com/jmacj/better-lgu-directory/pull/387))
- Iligan City, Lanao del Norte: Socials, Maintainer/s ([#488](https://github.com/jmacj/better-lgu-directory/pull/488))
- Lapu-Lapu City, Cebu: Socials ([#364](https://github.com/jmacj/better-lgu-directory/pull/364))
- Lucena City, Quezon: link, Socials ([#489](https://github.com/jmacj/better-lgu-directory/pull/489))
- Manila City, Metro Manila: Socials ([#471](https://github.com/jmacj/better-lgu-directory/pull/471))
- Mati City, Davao Oriental: Socials ([#347](https://github.com/jmacj/better-lgu-directory/pull/347))
- Puerto Princesa City, Palawan: repository ([#360](https://github.com/jmacj/better-lgu-directory/pull/360))
- San Jose City, Nueva Ecija: link, repository ([#414](https://github.com/jmacj/better-lgu-directory/pull/414))
- San Mariano, Isabela: Maintainer/s ([#379](https://github.com/jmacj/better-lgu-directory/pull/379))
- San Pedro City, Laguna: link, Socials ([#431](https://github.com/jmacj/better-lgu-directory/pull/431))
- Tacloban City, Leyte: repository ([#413](https://github.com/jmacj/better-lgu-directory/pull/413))
- Taguig City, Metro Manila: link, Maintainer/s ([#383](https://github.com/jmacj/better-lgu-directory/pull/383))
- Tampakan, South Cotabato: link ([#336](https://github.com/jmacj/better-lgu-directory/pull/336))
- Tanza, Cavite: link ([#515](https://github.com/jmacj/better-lgu-directory/pull/515))
- Valenzuela City, Metro Manila: Socials ([#393](https://github.com/jmacj/better-lgu-directory/pull/393))

</details>

<details markdown="1"><summary>New Budget Portals (34)</summary>

- Albay Province ([#381](https://github.com/jmacj/better-lgu-directory/pull/381))
- Alcala, Pangasinan ([#505](https://github.com/jmacj/better-lgu-directory/pull/505))
- Bagabag, Nueva Vizcaya ([#409](https://github.com/jmacj/better-lgu-directory/pull/409))
- Bagac, Bataan ([#517](https://github.com/jmacj/better-lgu-directory/pull/517))
- Bataan Province ([#517](https://github.com/jmacj/better-lgu-directory/pull/517))
- Batangas Province ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Bukidnon Province ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Bulacan Province ([#389](https://github.com/jmacj/better-lgu-directory/pull/389))
- Bulakan, Bulacan ([#420](https://github.com/jmacj/better-lgu-directory/pull/420))
- Cabanatuan City, Nueva Ecija ([#378](https://github.com/jmacj/better-lgu-directory/pull/378))
- Calapan City, Oriental Mindoro ([#399](https://github.com/jmacj/better-lgu-directory/pull/399), [#452](https://github.com/jmacj/better-lgu-directory/pull/452))
- Catanduanes Province ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Corella, Bohol ([#476](https://github.com/jmacj/better-lgu-directory/pull/476))
- Iligan City, Lanao del Norte ([#373](https://github.com/jmacj/better-lgu-directory/pull/373))
- Ilocos Norte Province ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Lapu-Lapu City, Cebu ([#376](https://github.com/jmacj/better-lgu-directory/pull/376), [#452](https://github.com/jmacj/better-lgu-directory/pull/452))
- Las Piñas City, Metro Manila ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Leganes, Iloilo ([#470](https://github.com/jmacj/better-lgu-directory/pull/470))
- Lipa City, Batangas ([#462](https://github.com/jmacj/better-lgu-directory/pull/462))
- Los Baños, Laguna ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Manila City, Metro Manila ([#396](https://github.com/jmacj/better-lgu-directory/pull/396))
- Marinduque Province ([#392](https://github.com/jmacj/better-lgu-directory/pull/392))
- Miagao, Iloilo ([#407](https://github.com/jmacj/better-lgu-directory/pull/407))
- Morong, Rizal ([#401](https://github.com/jmacj/better-lgu-directory/pull/401))
- Nueva Vizcaya Province ([#409](https://github.com/jmacj/better-lgu-directory/pull/409))
- Pagbilao, Quezon ([#509](https://github.com/jmacj/better-lgu-directory/pull/509))
- Pampanga Province ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Puerto Princesa City, Palawan ([#400](https://github.com/jmacj/better-lgu-directory/pull/400), [213c8d6](https://github.com/jmacj/better-lgu-directory/commit/213c8d69b104aab2c4849dff59a1ef830fc40393))
- Rosario, Batangas ([#375](https://github.com/jmacj/better-lgu-directory/pull/375))
- Silang, Cavite ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Solano, Nueva Vizcaya ([#511](https://github.com/jmacj/better-lgu-directory/pull/511))
- Sorsogon Province ([#398](https://github.com/jmacj/better-lgu-directory/pull/398))
- Taal, Batangas ([#370](https://github.com/jmacj/better-lgu-directory/pull/370))
- Tanza, Cavite ([#515](https://github.com/jmacj/better-lgu-directory/pull/515))

</details>

## [2026.10] - 2026-10-31

30 new Entries, 7 status changes, 1 adoption and 1 removal.

### Directory changes

At month end: 137 Entries, 55 🟢 Active.

**Status changes**

- Angeles City, Pampanga: 🔵 Planned → 🟡 Work in Progress ([#326](https://github.com/jmacj/better-lgu-directory/pull/326))
- Bayawan, Negros Oriental: 🟡 Work in Progress → 🟢 Active ([#312](https://github.com/jmacj/better-lgu-directory/pull/312))
- City of San Fernando, Pampanga: 🔵 Planned → 🟢 Active ([#277](https://github.com/jmacj/better-lgu-directory/pull/277))
- City of Santa Rosa, Laguna: 🔵 Planned → 🟡 Work in Progress ([#268](https://github.com/jmacj/better-lgu-directory/pull/268))
- Naguilian, La Union: 🔵 Planned → 🟡 Work in Progress ([#305](https://github.com/jmacj/better-lgu-directory/pull/305))
- Naic, Cavite: 🔵 Planned → 🟢 Active ([#296](https://github.com/jmacj/better-lgu-directory/pull/296))
- Puerto Princesa City, Palawan: 🟡 Work in Progress → 🟢 Active ([#330](https://github.com/jmacj/better-lgu-directory/pull/330))

**Adopted**

- Dinalupihan, Bataan: taken over by a new Maintainer ([#293](https://github.com/jmacj/better-lgu-directory/pull/293))

**Removed**

- Magsaysay, Davao del Sur ([#290](https://github.com/jmacj/better-lgu-directory/pull/290))

<details markdown="1"><summary>New Entries (30)</summary>

- Alangalang, Leyte: 🟡 Work in Progress ([#270](https://github.com/jmacj/better-lgu-directory/pull/270))
- Albay Province: 🟡 Work in Progress ([#273](https://github.com/jmacj/better-lgu-directory/pull/273))
- Aleosan, Cotabato: 🔵 Planned ([#302](https://github.com/jmacj/better-lgu-directory/pull/302))
- Bagac, Bataan: 🔵 Planned ([#299](https://github.com/jmacj/better-lgu-directory/pull/299))
- Basista, Pangasinan: 🟡 Work in Progress ([#292](https://github.com/jmacj/better-lgu-directory/pull/292))
- Calatagan, Batangas: 🟢 Active ([#281](https://github.com/jmacj/better-lgu-directory/pull/281), [#288](https://github.com/jmacj/better-lgu-directory/pull/288))
- Catbalogan City, Samar: 🔵 Planned ([#289](https://github.com/jmacj/better-lgu-directory/pull/289))
- Cavinti, Laguna: 🟡 Work in Progress ([#332](https://github.com/jmacj/better-lgu-directory/pull/332))
- City of San Fernando, La Union: 🟢 Active ([#328](https://github.com/jmacj/better-lgu-directory/pull/328))
- Davao del Sur, Davao Region: 🟡 Work in Progress ([#290](https://github.com/jmacj/better-lgu-directory/pull/290))
- Dipolog City, Zamboanga del Norte: 🟡 Work in Progress ([#329](https://github.com/jmacj/better-lgu-directory/pull/329))
- Gattaran, Cagayan: 🟡 Work in Progress ([#275](https://github.com/jmacj/better-lgu-directory/pull/275))
- Hermosa, Bataan: 🟢 Active ([#320](https://github.com/jmacj/better-lgu-directory/pull/320))
- Kabankalan City, Negros Occidental: 🟢 Active ([#280](https://github.com/jmacj/better-lgu-directory/pull/280))
- Labo, Camarines Norte: 🟡 Work in Progress ([#297](https://github.com/jmacj/better-lgu-directory/pull/297))
- Lal-lo, Cagayan Valley: 🟢 Active ([#276](https://github.com/jmacj/better-lgu-directory/pull/276))
- Lapu Lapu City, Cebu: 🟢 Active ([#300](https://github.com/jmacj/better-lgu-directory/pull/300))
- Malinao, Albay: 🟡 Work in Progress ([#308](https://github.com/jmacj/better-lgu-directory/pull/308))
- Marawi City, Lanao del Sur: 🔵 Planned ([#306](https://github.com/jmacj/better-lgu-directory/pull/306))
- Marikina City, Metro Manila: 🟢 Active ([#298](https://github.com/jmacj/better-lgu-directory/pull/298), [#324](https://github.com/jmacj/better-lgu-directory/pull/324))
- Morong, Rizal: 🟢 Active ([#301](https://github.com/jmacj/better-lgu-directory/pull/301), [#311](https://github.com/jmacj/better-lgu-directory/pull/311))
- Pagbilao, Quezon: 🟢 Active ([#248](https://github.com/jmacj/better-lgu-directory/pull/248), [#294](https://github.com/jmacj/better-lgu-directory/pull/294))
- Pasay City, Metro Manila: 🔵 Planned ([#319](https://github.com/jmacj/better-lgu-directory/pull/319))
- Plaridel, Bulacan: 🟡 Work in Progress ([#323](https://github.com/jmacj/better-lgu-directory/pull/323))
- Ramon, Isabela: 🟡 Work in Progress ([#316](https://github.com/jmacj/better-lgu-directory/pull/316))
- San Jose City, Nueva Ecija: 🔵 Planned ([#266](https://github.com/jmacj/better-lgu-directory/pull/266))
- Santa Maria, Bulacan: 🟡 Work in Progress ([#269](https://github.com/jmacj/better-lgu-directory/pull/269))
- Talibon, Bohol: 🟡 Work in Progress ([#310](https://github.com/jmacj/better-lgu-directory/pull/310))
- Tampakan, South Cotabato: 🟡 Work in Progress ([#291](https://github.com/jmacj/better-lgu-directory/pull/291))
- Valenzuela City, Metro Manila: 🔵 Planned ([#283](https://github.com/jmacj/better-lgu-directory/pull/283))

</details>

**Other updates**

- Bayawan, Negros Oriental: link ([#312](https://github.com/jmacj/better-lgu-directory/pull/312))
- Bayawan, Negros Oriental: link, Socials ([#314](https://github.com/jmacj/better-lgu-directory/pull/314))
- City of San Fernando, Pampanga: link, Socials ([#277](https://github.com/jmacj/better-lgu-directory/pull/277))
- City of Santa Rosa, Laguna: link ([#268](https://github.com/jmacj/better-lgu-directory/pull/268))
- Makati City, Metro Manila: Socials ([#282](https://github.com/jmacj/better-lgu-directory/pull/282))
- Naguilian, La Union: link, repository ([#305](https://github.com/jmacj/better-lgu-directory/pull/305))
- Naic, Cavite: link ([#296](https://github.com/jmacj/better-lgu-directory/pull/296))
- Puerto Princesa City, Palawan: link, Socials ([#330](https://github.com/jmacj/better-lgu-directory/pull/330))

## [2026.09] - 2026-09-30

15 new Entries and 9 status changes.

### Directory changes

At month end: 108 Entries, 42 🟢 Active.

**Status changes**

- Bacoor City, Cavite: 🟡 Work in Progress → 🟢 Active ([#267](https://github.com/jmacj/better-lgu-directory/pull/267))
- Carigara, Leyte: 🔵 Planned → 🟡 Work in Progress ([#271](https://github.com/jmacj/better-lgu-directory/pull/271))
- Inabanga, Bohol: 🔵 Planned → 🟡 Work in Progress ([#241](https://github.com/jmacj/better-lgu-directory/pull/241))
- Legazpi, Albay: 🔵 Planned → 🟢 Active ([#237](https://github.com/jmacj/better-lgu-directory/pull/237))
- Limay, Bataan: 🟡 Work in Progress → 🟢 Active ([#284](https://github.com/jmacj/better-lgu-directory/pull/284))
- Lucena City, Quezon: 🔵 Planned → 🟡 Work in Progress ([#238](https://github.com/jmacj/better-lgu-directory/pull/238))
- Mapandan, Pangasinan: 🔵 Planned → 🟢 Active ([#256](https://github.com/jmacj/better-lgu-directory/pull/256))
- Pagsanjan, Laguna: 🔵 Planned → 🟡 Work in Progress ([#246](https://github.com/jmacj/better-lgu-directory/pull/246))
- Tanza, Cavite: 🔵 Planned → 🟡 Work in Progress ([#255](https://github.com/jmacj/better-lgu-directory/pull/255))

**New Entries**

- Bauang, La Union: 🟡 Work in Progress ([#245](https://github.com/jmacj/better-lgu-directory/pull/245), [#265](https://github.com/jmacj/better-lgu-directory/pull/265))
- City of Santa Rosa, Laguna: 🔵 Planned ([#261](https://github.com/jmacj/better-lgu-directory/pull/261))
- Liliw, Laguna: 🟡 Work in Progress ([#251](https://github.com/jmacj/better-lgu-directory/pull/251))
- Maasin City, Southern Leyte: 🟡 Work in Progress ([#258](https://github.com/jmacj/better-lgu-directory/pull/258))
- Makati City, Metro Manila: 🟢 Active ([#236](https://github.com/jmacj/better-lgu-directory/pull/236), [#279](https://github.com/jmacj/better-lgu-directory/pull/279))
- Mandaue City, Cebu: 🔵 Planned ([#240](https://github.com/jmacj/better-lgu-directory/pull/240))
- Minalabac, Camarines Sur: 🔵 Planned ([#253](https://github.com/jmacj/better-lgu-directory/pull/253))
- Naguilian, La Union: 🔵 Planned ([#252](https://github.com/jmacj/better-lgu-directory/pull/252))
- Pila, Laguna: 🟡 Work in Progress ([#259](https://github.com/jmacj/better-lgu-directory/pull/259))
- Rizal, Nueva Ecija: 🟡 Work in Progress ([#250](https://github.com/jmacj/better-lgu-directory/pull/250), [#285](https://github.com/jmacj/better-lgu-directory/pull/285))
- Roxas City, Capiz: 🔵 Planned ([#263](https://github.com/jmacj/better-lgu-directory/pull/263))
- San Carlos City, Pangasinan: 🟢 Active ([#239](https://github.com/jmacj/better-lgu-directory/pull/239), [#264](https://github.com/jmacj/better-lgu-directory/pull/264))
- Santa Cruz, Laguna: 🟡 Work in Progress ([#244](https://github.com/jmacj/better-lgu-directory/pull/244))
- Tabaco City, Albay: 🟡 Work in Progress ([#249](https://github.com/jmacj/better-lgu-directory/pull/249))
- Tacloban City, Leyte: 🔵 Planned ([#260](https://github.com/jmacj/better-lgu-directory/pull/260))

**Other updates**

- Bacoor City, Cavite: link, Socials ([#267](https://github.com/jmacj/better-lgu-directory/pull/267))
- Carigara, Leyte: link, repository, Maintainer/s ([#271](https://github.com/jmacj/better-lgu-directory/pull/271))
- Inabanga, Bohol: link, repository ([#241](https://github.com/jmacj/better-lgu-directory/pull/241))
- Legazpi, Albay: link, repository, Socials ([#237](https://github.com/jmacj/better-lgu-directory/pull/237))
- Limay, Bataan: repository ([#284](https://github.com/jmacj/better-lgu-directory/pull/284))
- Lucena City, Quezon: repository, Maintainer/s ([#238](https://github.com/jmacj/better-lgu-directory/pull/238))
- Mapandan, Pangasinan: link ([#256](https://github.com/jmacj/better-lgu-directory/pull/256))
- Mapandan, Pangasinan: Maintainer/s ([#257](https://github.com/jmacj/better-lgu-directory/pull/257))
- Pagsanjan, Laguna: repository ([#246](https://github.com/jmacj/better-lgu-directory/pull/246))
- Zamboanga City, Zamboanga del Sur: link, Socials ([#234](https://github.com/jmacj/better-lgu-directory/pull/234))

## [2026.08] - 2026-08-31

### Added
- **Featured Portal**: the home page shows one 🟢 Active portal each day, with its image, title and description. It changes at midnight Manila time ([#132](https://github.com/jmacj/better-lgu-directory/issues/132), [#134](https://github.com/jmacj/better-lgu-directory/issues/134), [#135](https://github.com/jmacj/better-lgu-directory/issues/135), [#143](https://github.com/jmacj/better-lgu-directory/issues/143), [#145](https://github.com/jmacj/better-lgu-directory/issues/145)).
- **Logo band**: a scrolling band of Active portals' logos sits between the home page's header and the directory ([#179](https://github.com/jmacj/better-lgu-directory/issues/179), [#182](https://github.com/jmacj/better-lgu-directory/issues/182), [#183](https://github.com/jmacj/better-lgu-directory/issues/183), [#191](https://github.com/jmacj/better-lgu-directory/issues/191)).
- **Repository activity**: each directory row shows when its code was last updated on GitHub ([#162](https://github.com/jmacj/better-lgu-directory/issues/162), [#163](https://github.com/jmacj/better-lgu-directory/issues/163), [#164](https://github.com/jmacj/better-lgu-directory/issues/164)).
- **Open for Adoption**: a 🔵 Planned Entry with no activity for over 30 days is tagged ⚠️ Stale and 🤝 Open for Adoption, so someone else can take it on. The tags show in the directory, and a filter lists the Entries looking for a Maintainer ([#92](https://github.com/jmacj/better-lgu-directory/issues/92), [#106](https://github.com/jmacj/better-lgu-directory/issues/106)).
- **Threads** joins the platforms in the Socials column ([#217](https://github.com/jmacj/better-lgu-directory/issues/217)).

### Fixed
- The Featured Portal's badge sits on the image at its intended size, colour and alignment ([#137](https://github.com/jmacj/better-lgu-directory/issues/137), [#139](https://github.com/jmacj/better-lgu-directory/issues/139), [#141](https://github.com/jmacj/better-lgu-directory/issues/141), [#146](https://github.com/jmacj/better-lgu-directory/issues/146)).
- The Logo band renders, scrolls without pushing the page sideways, and never shows the same logo twice in a row ([#184](https://github.com/jmacj/better-lgu-directory/issues/184), [#185](https://github.com/jmacj/better-lgu-directory/issues/185), [#186](https://github.com/jmacj/better-lgu-directory/issues/186), [#188](https://github.com/jmacj/better-lgu-directory/issues/188), [#189](https://github.com/jmacj/better-lgu-directory/issues/189)), and style updates reach visitors without a hard refresh ([#187](https://github.com/jmacj/better-lgu-directory/issues/187)).
- A row's repository activity shows nothing, not a dash, when GitHub can't be reached ([#166](https://github.com/jmacj/better-lgu-directory/issues/166)).
- Calauan's domain had a typo ([#138](https://github.com/jmacj/better-lgu-directory/issues/138)), and Las Piñas City's Repository link pointed at a personal fork instead of the city's repository ([#165](https://github.com/jmacj/better-lgu-directory/issues/165)).
- The report that finds Entries due for the ⚠️ Stale tag counted a capitalisation fix as activity, which hid an Entry that had been quiet for 37 days ([#196](https://github.com/jmacj/better-lgu-directory/issues/196)).

### Directory changes

At month end: 93 Entries, 36 🟢 Active.

**Status changes**

- Aborlan, Palawan: 🟡 Work in Progress → 🟢 Active ([#161](https://github.com/jmacj/better-lgu-directory/pull/161))
- Agoo, La Union: 🔵 Planned → 🟡 Work in Progress ([#156](https://github.com/jmacj/better-lgu-directory/pull/156))
- Alaminos City, Pangasinan: 🟡 Work in Progress → 🟢 Active ([#174](https://github.com/jmacj/better-lgu-directory/pull/174))
- Aurora, Zamboanga del Sur: 🟡 Work in Progress → 🟢 Active ([#205](https://github.com/jmacj/better-lgu-directory/pull/205))
- Bacoor City, Cavite: 🔵 Planned → 🟡 Work in Progress ([#202](https://github.com/jmacj/better-lgu-directory/pull/202))
- Baler, Aurora: 🔵 Planned → 🟡 Work in Progress ([#158](https://github.com/jmacj/better-lgu-directory/pull/158)) → 🟢 Active ([#223](https://github.com/jmacj/better-lgu-directory/pull/223))
- Bayawan, Negros Oriental: 🔵 Planned → 🟡 Work in Progress ([#177](https://github.com/jmacj/better-lgu-directory/pull/177))
- Calapan, Oriental Mindoro: 🟡 Work in Progress → 🟢 Active ([#160](https://github.com/jmacj/better-lgu-directory/pull/160))
- Infanta, Quezon: 🔵 Planned → 🟡 Work in Progress ([#153](https://github.com/jmacj/better-lgu-directory/pull/153)) → 🟢 Active ([#224](https://github.com/jmacj/better-lgu-directory/pull/224))
- Meycauayan, Bulacan: 🟡 Work in Progress → 🟢 Active ([#170](https://github.com/jmacj/better-lgu-directory/pull/170))
- Puerto Princesa City, Palawan: 🔵 Planned → 🟡 Work in Progress ([#150](https://github.com/jmacj/better-lgu-directory/pull/150))
- Teresa, Rizal: 🔵 Planned → 🟡 Work in Progress ([#157](https://github.com/jmacj/better-lgu-directory/pull/157))

**Now 🤝 Open for Adoption**

- Dinalupihan, Bataan: alongside ⚠️ Stale ([#92](https://github.com/jmacj/better-lgu-directory/pull/92))
- Santo Tomas, Pangasinan: alongside ⚠️ Stale ([#92](https://github.com/jmacj/better-lgu-directory/pull/92))

<details markdown="1"><summary>New Entries (26)</summary>

- Aklan Province: 🟢 Active ([#171](https://github.com/jmacj/better-lgu-directory/pull/171))
- Baguio City, Benguet: 🟢 Active ([#216](https://github.com/jmacj/better-lgu-directory/pull/216), [#230](https://github.com/jmacj/better-lgu-directory/pull/230))
- Bicol Region: 🟢 Active ([#199](https://github.com/jmacj/better-lgu-directory/pull/199), [#203](https://github.com/jmacj/better-lgu-directory/pull/203))
- Bulakan, Bulacan: 🟡 Work in Progress ([#149](https://github.com/jmacj/better-lgu-directory/pull/149))
- Caloocan City, Metro Manila: 🟢 Active ([#198](https://github.com/jmacj/better-lgu-directory/pull/198), [#209](https://github.com/jmacj/better-lgu-directory/pull/209), [#219](https://github.com/jmacj/better-lgu-directory/pull/219))
- Cavite City, Cavite: 🟢 Active ([#159](https://github.com/jmacj/better-lgu-directory/pull/159))
- City of Mati, Davao Oriental: 🟡 Work in Progress ([#193](https://github.com/jmacj/better-lgu-directory/pull/193), [#225](https://github.com/jmacj/better-lgu-directory/pull/225))
- City of San Fernando, Pampanga: 🔵 Planned ([#231](https://github.com/jmacj/better-lgu-directory/pull/231))
- Dagupan City, Pangasinan: 🔵 Planned ([#214](https://github.com/jmacj/better-lgu-directory/pull/214))
- Dumaguete City, Negros Oriental: 🔵 Planned ([#173](https://github.com/jmacj/better-lgu-directory/pull/173))
- Inabanga, Bohol: 🔵 Planned ([#229](https://github.com/jmacj/better-lgu-directory/pull/229))
- Kabugao, Apayao: 🟢 Active ([#147](https://github.com/jmacj/better-lgu-directory/pull/147), [#208](https://github.com/jmacj/better-lgu-directory/pull/208))
- Maddela, Quirino: 🟢 Active ([#201](https://github.com/jmacj/better-lgu-directory/pull/201), [#232](https://github.com/jmacj/better-lgu-directory/pull/232))
- Magsaysay, Davao del Sur: 🔵 Planned ([#181](https://github.com/jmacj/better-lgu-directory/pull/181))
- Malolos, Bulacan: 🟢 Active ([#192](https://github.com/jmacj/better-lgu-directory/pull/192), [#206](https://github.com/jmacj/better-lgu-directory/pull/206), [#218](https://github.com/jmacj/better-lgu-directory/pull/218))
- Mapandan, Pangasinan: 🔵 Planned ([#226](https://github.com/jmacj/better-lgu-directory/pull/226))
- Naic, Cavite: 🔵 Planned ([#220](https://github.com/jmacj/better-lgu-directory/pull/220))
- Pagsanjan, Laguna: 🔵 Planned ([#227](https://github.com/jmacj/better-lgu-directory/pull/227))
- Paombong, Bulacan: 🔵 Planned ([#178](https://github.com/jmacj/better-lgu-directory/pull/178))
- Pasig City, Metro Manila: 🟡 Work in Progress ([#155](https://github.com/jmacj/better-lgu-directory/pull/155), [#235](https://github.com/jmacj/better-lgu-directory/pull/235))
- Samal, Bataan: 🔵 Planned ([#233](https://github.com/jmacj/better-lgu-directory/pull/233))
- San Mariano, Isabela: 🔵 Planned ([#152](https://github.com/jmacj/better-lgu-directory/pull/152))
- Surallah, South Cotabato: 🔵 Planned ([#194](https://github.com/jmacj/better-lgu-directory/pull/194))
- Tago, Surigao del Sur: 🟡 Work in Progress ([#151](https://github.com/jmacj/better-lgu-directory/pull/151), [#167](https://github.com/jmacj/better-lgu-directory/pull/167))
- Trece Martires City, Cavite: 🟢 Active ([#228](https://github.com/jmacj/better-lgu-directory/pull/228))
- Zamboanga City, Zamboanga del Sur: 🟡 Work in Progress ([#213](https://github.com/jmacj/better-lgu-directory/pull/213))

</details>

**Other updates**

- Agoo, La Union: link, repository ([#156](https://github.com/jmacj/better-lgu-directory/pull/156))
- Alaminos City, Pangasinan: repository, Socials ([#174](https://github.com/jmacj/better-lgu-directory/pull/174))
- Bacoor City, Cavite: repository, Maintainer/s ([#197](https://github.com/jmacj/better-lgu-directory/pull/197))
- Baler, Aurora: repository, Maintainer/s ([#158](https://github.com/jmacj/better-lgu-directory/pull/158))
- Baler, Aurora: link ([#223](https://github.com/jmacj/better-lgu-directory/pull/223))
- Calapan, Oriental Mindoro: repository ([#160](https://github.com/jmacj/better-lgu-directory/pull/160))
- Calapan, Oriental Mindoro: Socials ([#210](https://github.com/jmacj/better-lgu-directory/pull/210))
- Infanta, Quezon: repository ([#153](https://github.com/jmacj/better-lgu-directory/pull/153))
- Infanta, Quezon: repository ([#169](https://github.com/jmacj/better-lgu-directory/pull/169))
- Infanta, Quezon: link ([#172](https://github.com/jmacj/better-lgu-directory/pull/172))
- Las Piñas City, Metro Manila: repository ([#165](https://github.com/jmacj/better-lgu-directory/pull/165))
- Meycauayan, Bulacan: link ([#170](https://github.com/jmacj/better-lgu-directory/pull/170))
- Puerto Princesa City, Palawan: Maintainer/s ([#92](https://github.com/jmacj/better-lgu-directory/pull/92))
- Puerto Princesa City, Palawan: repository ([#154](https://github.com/jmacj/better-lgu-directory/pull/154))
- Teresa, Rizal: repository ([#157](https://github.com/jmacj/better-lgu-directory/pull/157))

## [2026.07] - 2026-07-31

### Added
- **Pull request triage**: pull requests are labelled automatically. Ones that add or change an Entry get a comment listing any LGU already in the directory and checking that every new link works. Pull requests left waiting on changes for 14 days are labelled `stale` and closed a week later ([#108](https://github.com/jmacj/better-lgu-directory/issues/108), [#110](https://github.com/jmacj/better-lgu-directory/issues/110)).
- **Discord reporting guide**: GUIDE.md shows how a portal can send citizen reports and feedback to the BetterGov.ph Discord, and what bot protection it needs first ([#73](https://github.com/jmacj/better-lgu-directory/issues/73)).

### Changed
- Questions and proposals go to GitHub Discussions instead of issues ([#112](https://github.com/jmacj/better-lgu-directory/issues/112)).

### Directory changes

At month end: 67 Entries, 20 🟢 Active.

**Status changes**

- Iligan City, Lanao del Norte: 🟡 Work in Progress → 🟢 Active ([#74](https://github.com/jmacj/better-lgu-directory/pull/74))
- Limay, Bataan: 🔵 Planned → 🟡 Work in Progress ([#90](https://github.com/jmacj/better-lgu-directory/pull/90))
- Piat, Cagayan Valley: 🔵 Planned → 🟡 Work in Progress ([#91](https://github.com/jmacj/better-lgu-directory/pull/91))
- San Jose, Antique: 🔵 Planned → 🟡 Work in Progress ([#118](https://github.com/jmacj/better-lgu-directory/pull/118))
- Tanay, Rizal: 🟡 Work in Progress → 🟢 Active ([#83](https://github.com/jmacj/better-lgu-directory/pull/83))

<details markdown="1"><summary>New Entries (22)</summary>

- Aborlan, Palawan: 🟡 Work in Progress ([#111](https://github.com/jmacj/better-lgu-directory/pull/111), [#117](https://github.com/jmacj/better-lgu-directory/pull/117))
- Agoo, La Union: 🔵 Planned ([#88](https://github.com/jmacj/better-lgu-directory/pull/88))
- Aurora, Zamboanga del Sur: 🟡 Work in Progress ([#96](https://github.com/jmacj/better-lgu-directory/pull/96))
- Bacoor City, Cavite: 🔵 Planned ([#80](https://github.com/jmacj/better-lgu-directory/pull/80))
- Balanga, Bataan: 🟡 Work in Progress ([#89](https://github.com/jmacj/better-lgu-directory/pull/89))
- Baler, Aurora: 🔵 Planned ([#103](https://github.com/jmacj/better-lgu-directory/pull/103))
- Bayawan, Negros Oriental: 🔵 Planned ([#79](https://github.com/jmacj/better-lgu-directory/pull/79))
- Bocaue, Bulacan: 🟡 Work in Progress ([#95](https://github.com/jmacj/better-lgu-directory/pull/95), [#97](https://github.com/jmacj/better-lgu-directory/pull/97))
- Butuan City, Agusan del Norte: 🔵 Planned ([#109](https://github.com/jmacj/better-lgu-directory/pull/109))
- Calapan, Oriental Mindoro: 🟡 Work in Progress ([#101](https://github.com/jmacj/better-lgu-directory/pull/101), [#104](https://github.com/jmacj/better-lgu-directory/pull/104))
- Carigara, Leyte: 🔵 Planned ([#85](https://github.com/jmacj/better-lgu-directory/pull/85))
- City of Manila, Metro Manila: 🟡 Work in Progress ([#105](https://github.com/jmacj/better-lgu-directory/pull/105))
- Claver, Surigao del Norte: 🔵 Planned ([#86](https://github.com/jmacj/better-lgu-directory/pull/86))
- General Mariano Alvarez, Cavite: 🔵 Planned ([#99](https://github.com/jmacj/better-lgu-directory/pull/99))
- Infanta, Quezon: 🔵 Planned ([#94](https://github.com/jmacj/better-lgu-directory/pull/94))
- Lucena City, Quezon: 🔵 Planned ([#84](https://github.com/jmacj/better-lgu-directory/pull/84))
- Meycauayan, Bulacan: 🟡 Work in Progress ([#100](https://github.com/jmacj/better-lgu-directory/pull/100))
- Midsayap, North Cotabato: 🔵 Planned ([#102](https://github.com/jmacj/better-lgu-directory/pull/102))
- Quezon City, Metro Manila: 🔵 Planned ([#116](https://github.com/jmacj/better-lgu-directory/pull/116))
- Sara, Iloilo: 🟡 Work in Progress ([#77](https://github.com/jmacj/better-lgu-directory/pull/77))
- Taguig City, Metro Manila: 🔵 Planned ([#75](https://github.com/jmacj/better-lgu-directory/pull/75))
- Tandag City, Surigao del Sur: 🟡 Work in Progress ([#98](https://github.com/jmacj/better-lgu-directory/pull/98))

</details>

**Other updates**

- Libmanan, Camarines Sur: Socials ([#81](https://github.com/jmacj/better-lgu-directory/pull/81))
- Libmanan, Camarines Sur: link ([#82](https://github.com/jmacj/better-lgu-directory/pull/82))
- Limay, Bataan: link, repository, Socials, Maintainer/s ([#90](https://github.com/jmacj/better-lgu-directory/pull/90))
- Piat, Cagayan Valley: repository ([#91](https://github.com/jmacj/better-lgu-directory/pull/91))
- San Jose, Antique: repository ([#118](https://github.com/jmacj/better-lgu-directory/pull/118))
- Tanay, Rizal: link, Socials ([#83](https://github.com/jmacj/better-lgu-directory/pull/83))

## [2026.06] - 2026-06-30

### Added
- **Socials column**: the directory's Facebook column became a Socials column, with room for several links per LGU: Facebook, X, Instagram, LinkedIn, YouTube, TikTok and Bluesky. The website shows them as platform icons, with a generic icon for any other link ([#67](https://github.com/jmacj/better-lgu-directory/issues/67), [#68](https://github.com/jmacj/better-lgu-directory/issues/68)).

### Changed
- The directory's introduction now speaks to people building portals ([#46](https://github.com/jmacj/better-lgu-directory/issues/46)), and the guide asks builders to check the directory for their LGU before starting ([#45](https://github.com/jmacj/better-lgu-directory/issues/45)).

### Fixed
- Social icons show inside table cells, with their hover colours ([#69](https://github.com/jmacj/better-lgu-directory/issues/69)).
- An empty cell shows a single dash everywhere ([#70](https://github.com/jmacj/better-lgu-directory/issues/70), [#72](https://github.com/jmacj/better-lgu-directory/issues/72)).
- The website sync copes with quotes in a cell, malformed Socials cells, and links containing parentheses ([#67](https://github.com/jmacj/better-lgu-directory/issues/67)).

### For contributors
- Put social links in the Socials column as comma-separated `[Label](url)` links, and write an empty cell as a single `-`. The pull request template and the update-entry issue template match ([#67](https://github.com/jmacj/better-lgu-directory/issues/67), [#72](https://github.com/jmacj/better-lgu-directory/issues/72)).

### Directory changes

At month end: 45 Entries, 18 🟢 Active.

**Status changes**

- Iligan City, Lanao del Norte: 🔵 Planned → 🟡 Work in Progress ([#41](https://github.com/jmacj/better-lgu-directory/pull/41))
- Olongapo City, Zambales: 🟡 Work in Progress → 🟢 Active ([#44](https://github.com/jmacj/better-lgu-directory/pull/44))
- San Pascual, Masbate: 🔵 Planned → 🟡 Work in Progress ([#40](https://github.com/jmacj/better-lgu-directory/pull/40))

**New Entries**

- Alaminos City, Pangasinan: 🟡 Work in Progress ([#54](https://github.com/jmacj/better-lgu-directory/pull/54), [#64](https://github.com/jmacj/better-lgu-directory/pull/64))
- Angeles City, Pampanga: 🔵 Planned ([#48](https://github.com/jmacj/better-lgu-directory/pull/48))
- Atimonan, Quezon: 🟡 Work in Progress ([#38](https://github.com/jmacj/better-lgu-directory/pull/38), [#65](https://github.com/jmacj/better-lgu-directory/pull/65))
- Cabanatuan City, Nueva Ecija: 🟢 Active ([#47](https://github.com/jmacj/better-lgu-directory/pull/47), [#53](https://github.com/jmacj/better-lgu-directory/pull/53), [#55](https://github.com/jmacj/better-lgu-directory/pull/55), [#58](https://github.com/jmacj/better-lgu-directory/pull/58))
- Calamba, Laguna: 🟡 Work in Progress ([#43](https://github.com/jmacj/better-lgu-directory/pull/43), [#61](https://github.com/jmacj/better-lgu-directory/pull/61))
- Cebu City, Cebu: 🟡 Work in Progress ([#50](https://github.com/jmacj/better-lgu-directory/pull/50))
- Dinalupihan, Bataan: 🔵 Planned ([#42](https://github.com/jmacj/better-lgu-directory/pull/42))
- Koronadal City, South Cotabato: 🟡 Work in Progress ([#52](https://github.com/jmacj/better-lgu-directory/pull/52))
- Legazpi, Albay: 🔵 Planned ([#60](https://github.com/jmacj/better-lgu-directory/pull/60))
- Piat, Cagayan Valley: 🔵 Planned ([#51](https://github.com/jmacj/better-lgu-directory/pull/51))
- Santa Barbara, Pangasinan: 🟡 Work in Progress ([#56](https://github.com/jmacj/better-lgu-directory/pull/56), [#62](https://github.com/jmacj/better-lgu-directory/pull/62))
- Santo Tomas, Pangasinan: 🔵 Planned ([#57](https://github.com/jmacj/better-lgu-directory/pull/57))

**Other updates**

- Iligan City, Lanao del Norte: link, Maintainer/s ([#41](https://github.com/jmacj/better-lgu-directory/pull/41))
- Olongapo City, Zambales: link ([#44](https://github.com/jmacj/better-lgu-directory/pull/44))

## [2026.05] - 2026-05-31

13 new Entries and 3 status changes. The guide's tech stack and Getting Started steps were refreshed, and a broken Better Solano Starter link was fixed ([74a37c9](https://github.com/jmacj/better-lgu-directory/commit/74a37c9), [96a5828](https://github.com/jmacj/better-lgu-directory/commit/96a5828), [6c28f4d](https://github.com/jmacj/better-lgu-directory/commit/6c28f4d)).

### Directory changes

At month end: 33 Entries, 16 🟢 Active.

**Status changes**

- Allen, Northern Samar: 🟡 Work in Progress → 🟢 Active ([#24](https://github.com/jmacj/better-lgu-directory/pull/24))
- San Pablo, Laguna: 🔵 Planned → 🟡 Work in Progress ([#21](https://github.com/jmacj/better-lgu-directory/pull/21)) → 🟢 Active ([#31](https://github.com/jmacj/better-lgu-directory/pull/31))

**New Entries**

- Biñan, Laguna: 🔵 Planned ([#26](https://github.com/jmacj/better-lgu-directory/pull/26))
- Hilongos, Leyte: 🟡 Work in Progress ([#30](https://github.com/jmacj/better-lgu-directory/pull/30))
- Iligan City, Lanao del Norte: 🔵 Planned ([#34](https://github.com/jmacj/better-lgu-directory/pull/34))
- Libmanan, Camarines Sur: 🟡 Work in Progress ([#32](https://github.com/jmacj/better-lgu-directory/pull/32), [#36](https://github.com/jmacj/better-lgu-directory/pull/36))
- Limay, Bataan: 🔵 Planned ([#27](https://github.com/jmacj/better-lgu-directory/pull/27))
- Olongapo City, Zambales: 🟡 Work in Progress ([#25](https://github.com/jmacj/better-lgu-directory/pull/25))
- Puerto Princesa City, Palawan: 🔵 Planned ([#29](https://github.com/jmacj/better-lgu-directory/pull/29))
- San Jose, Antique: 🔵 Planned ([#22](https://github.com/jmacj/better-lgu-directory/pull/22))
- San Pascual, Masbate: 🔵 Planned ([#33](https://github.com/jmacj/better-lgu-directory/pull/33), [#35](https://github.com/jmacj/better-lgu-directory/pull/35))
- Tanay, Rizal: 🟡 Work in Progress ([#28](https://github.com/jmacj/better-lgu-directory/pull/28))
- Tanza, Cavite: 🔵 Planned ([#23](https://github.com/jmacj/better-lgu-directory/pull/23))
- Taytay, Rizal: 🟡 Work in Progress ([#20](https://github.com/jmacj/better-lgu-directory/pull/20))
- Teresa, Rizal: 🔵 Planned ([#37](https://github.com/jmacj/better-lgu-directory/pull/37))

**Other updates**

- Allen, Northern Samar: link, Socials ([#24](https://github.com/jmacj/better-lgu-directory/pull/24))
- San Pablo, Laguna: link ([#31](https://github.com/jmacj/better-lgu-directory/pull/31))

## [2026.04] - 2026-04-30

The first month after launch: 13 new Entries, and the website now updates itself whenever the directory changes ([47186a6](https://github.com/jmacj/better-lgu-directory/commit/47186a6)).

### Directory changes

At month end: 20 Entries, 14 🟢 Active.

**New Entries**

- Allen, Northern Samar: 🟡 Work in Progress ([#13](https://github.com/jmacj/better-lgu-directory/pull/13))
- Aparri, Cagayan Valley: 🟢 Active ([#18](https://github.com/jmacj/better-lgu-directory/pull/18), [#19](https://github.com/jmacj/better-lgu-directory/pull/19))
- Binangonan, Rizal: 🟡 Work in Progress ([#17](https://github.com/jmacj/better-lgu-directory/pull/17))
- Cabuyao City, Laguna: 🟢 Active ([#9](https://github.com/jmacj/better-lgu-directory/pull/9), [#12](https://github.com/jmacj/better-lgu-directory/pull/12))
- Dasmariñas City, Cavite: 🟢 Active ([#4](https://github.com/jmacj/better-lgu-directory/pull/4))
- Davao City, Davao Del Sur: 🟡 Work in Progress ([#11](https://github.com/jmacj/better-lgu-directory/pull/11))
- General Santos City, South Cotabato: 🟢 Active ([6e4bf58](https://github.com/jmacj/better-lgu-directory/commit/6e4bf58169e27eed12bfaed86c1247258f56cb4d))
- General Trias, Cavite: 🟢 Active ([#7](https://github.com/jmacj/better-lgu-directory/pull/7))
- Indang, Cavite: 🟢 Active ([#2](https://github.com/jmacj/better-lgu-directory/pull/2))
- San Pablo, Laguna: 🔵 Planned ([#16](https://github.com/jmacj/better-lgu-directory/pull/16))
- San Pedro, Laguna: 🟡 Work in Progress ([#8](https://github.com/jmacj/better-lgu-directory/pull/8))
- Tagaytay City, Cavite: 🟢 Active ([#1](https://github.com/jmacj/better-lgu-directory/pull/1))
- Tuguegarao, Cagayan Valley: 🟡 Work in Progress ([#10](https://github.com/jmacj/better-lgu-directory/pull/10))

## [1.0.0] - 2026-04-06

### Added
- **Official Directory Launch**: Initial rollout of the BetterGov.ph LGU Directory.
- **7 Initial Active LGUs**: Solano, Bacolod City, Calauan, Ormoc City, Los Baños, Las Piñas City, and Cainta.
- **3 Community Templates**: [Better Solano Starter](https://github.com/BetterSolano/bettersolano), [Better Los Baños Starter](https://github.com/BetterLosBanos/betterlb), and [Better Local Gov](https://github.com/iyanski/betterlocalgov).
- **Core Repository Infrastructure**:
  - Community documents: `LICENSE` (CC BY 4.0), `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `GUIDE.md`, and `TEMPLATES.md`.
  - GitHub integration: `.gitignore`, `.github/CODEOWNERS`, and `ISSUE_TEMPLATE/config.yml`.
  - Automated workflow templates: `PULL_REQUEST_TEMPLATE.md` and specialized Issue Templates (`update-entry.md`, `report-inactive.md`).

[2026.12]: https://github.com/jmacj/better-lgu-directory/compare/v2026.11...HEAD
[2026.11]: https://github.com/jmacj/better-lgu-directory/compare/v2026.10...v2026.11
[2026.10]: https://github.com/jmacj/better-lgu-directory/compare/v2026.09...v2026.10
[2026.09]: https://github.com/jmacj/better-lgu-directory/compare/v2026.08...v2026.09
[2026.08]: https://github.com/jmacj/better-lgu-directory/compare/v2026.07...v2026.08
[2026.07]: https://github.com/jmacj/better-lgu-directory/compare/v2026.06...v2026.07
[2026.06]: https://github.com/jmacj/better-lgu-directory/compare/v2026.05...v2026.06
[2026.05]: https://github.com/jmacj/better-lgu-directory/compare/v2026.04...v2026.05
[2026.04]: https://github.com/jmacj/better-lgu-directory/compare/v1.0.0...v2026.04
[1.0.0]: https://github.com/jmacj/better-lgu-directory/releases/tag/v1.0.0
