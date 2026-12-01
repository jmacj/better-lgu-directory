# Screenshots: PR #512

Visual references for [jmacj/better-lgu-directory#512](https://github.com/jmacj/better-lgu-directory/pull/512), *Site: adopt the BetterGov.ph design system*, as of the commit that adds this folder.

This folder is excluded from the site build (`_config.yml`, `exclude`), so GitHub Pages doesn't publish it.

## How they were taken

Full-page captures in headless Chrome from a build of the PR branch, JPEG at quality 85, with reduced motion (the logo band shows its static rail).

| Viewport | CSS size | Pixel ratio |
|---|---|---|
| Desktop | 1440 × 900 | 1× |
| Tablet | 768 × 1024 | 2× |
| Mobile | 390 × 844 | 2× |

## Files

| Page | Desktop | Tablet | Mobile |
|---|---|---|---|
| Home (`/`) | [01-home-desktop.jpg](01-home-desktop.jpg) | [01-home-tablet.jpg](01-home-tablet.jpg) | [01-home-mobile.jpg](01-home-mobile.jpg) |
| Budget Portals (`/budget`) | [02-budget-portals-desktop.jpg](02-budget-portals-desktop.jpg) | [02-budget-portals-tablet.jpg](02-budget-portals-tablet.jpg) | [02-budget-portals-mobile.jpg](02-budget-portals-mobile.jpg) |
| Maintainer Profiles (`/maintainers/`) | [03-maintainer-profiles-desktop.jpg](03-maintainer-profiles-desktop.jpg) | [03-maintainer-profiles-tablet.jpg](03-maintainer-profiles-tablet.jpg) | [03-maintainer-profiles-mobile.jpg](03-maintainer-profiles-mobile.jpg) |
| Guide (`/guide`), a docs page | [04-guide-desktop.jpg](04-guide-desktop.jpg) | [04-guide-tablet.jpg](04-guide-tablet.jpg) | [04-guide-mobile.jpg](04-guide-mobile.jpg) |
| A Maintainer Profile (`/maintainers/jmacj/`) | [05-maintainer-profile-desktop.jpg](05-maintainer-profile-desktop.jpg) | [05-maintainer-profile-tablet.jpg](05-maintainer-profile-tablet.jpg) | [05-maintainer-profile-mobile.jpg](05-maintainer-profile-mobile.jpg) |

## What they show

Every page is full-width on the 1504px page container and lines up with the header and footer. Every page opens on the same flat navy masthead (`#0A44BD`), with a white title and white breadcrumb links. Reading text stays within a 70-character measure; the width beside it is used by layout.

- **Desktop:**
  - Directory pages: the intro beside a "Get involved" panel; the Status legend band, step strips, and card and panel grids across the full width.
  - Docs pages: three columns (Documentation nav, text, "On this page").
  - Profile pages: the card as a left sidebar.
  - Every page: sections opened by a full-width hairline rule; the hero's primary link clearly stronger than the secondary.
- **Tablet:** the panels below the intro text; steps two-up; docs pages with the collapsible "On this page" box; wide tables scrolling inside their box.
- **Mobile:** one column in source order, mastheads at their full 64px padding, and no horizontal page scroll.

The featured portal on Home rotates daily, and the repository-activity line under each GitHub link is fetched live, so those parts vary between captures.
