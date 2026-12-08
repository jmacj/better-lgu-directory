---
layout: default
title: Guide
---
# How to Start Your Better LGU Portal

This guide walks you through creating a digital transparency portal for your local government unit (LGU) under the BetterGov.ph initiative.

---

## What Is a Better LGU Portal?

A Better LGU portal is a publicly accessible website that makes local government information — budgets, projects, officials, ordinances, and contact information — easy for citizens to find and understand. It is built and maintained by civic-minded developers and volunteers, independent of the official LGU website.

Examples:
- [bettersolano.org](https://bettersolano.org)
- [betterbacolod.org](https://betterbacolod.org)
- [bettercalauan.org](https://bettercalauan.org)
- [betterormoc.org](https://www.betterormoc.org/en)
- [betterlb.org](https://betterlb.org)
- [betterlaspinas.org](https://betterlaspinas.org)

---

## Before You Start

You do not need permission from your LGU to build a transparency portal. Most of the information you will publish is already public record. That said, reaching out to your LGU's public information office can open doors to better data and official cooperation.

**Recommended skills:**
- Basic web development (HTML/CSS/JavaScript or a framework like Vue or React)
- Git and GitHub
- Willingness to do research and data gathering

**Not a developer?** You can still register your LGU's intent and recruit a technical co-maintainer from the community.

---

## Step 1 — Search the Directory First

Before anything else, search the [directory](https://lgu.bettergov.ph) for your LGU. This avoids duplicating effort and connects you with people already working nearby.

- **Found, with a repository (🟢 Active or 🟡 Work in Progress):** contribute to the existing portal instead of starting a new one. Open its repository, read its `README` and `CONTRIBUTING`, and pick up an open issue or send a pull request.
- **Found, but 🔵 Planned or with no repository yet:** there is nothing to build on yet — reach out to the listed maintainer to team up and co-maintain.
- **Found, and marked 🤝 Open for Adoption:** nobody is actively on it. You can adopt the entry with a single PR — see [Stale Entries](CONTRIBUTING.md#stale-entries) and [Unmaintained Entries](CONTRIBUTING.md#unmaintained-entries).
- **Not listed:** it is yours to start. Continue below.

Each LGU has [one entry](CONTRIBUTING.md#one-lgu-one-entry), so don't add a second row for an LGU that's already listed. If you've already built a portal for one, start a [Discussion](https://github.com/jmacj/better-lgu-directory/discussions) or open your PR, and the listed Maintainer/s will be tagged. [Collisions](CONTRIBUTING.md#collisions) explains what happens next.

### Register Your Intent

Open a Pull Request to [this repository](https://github.com/jmacj/better-lgu-directory) to add your LGU to the directory with a `🔵 Planned` status. This is the first concrete step and signals to your community that something is coming.

See [CONTRIBUTING.md](CONTRIBUTING.md) for exact instructions.

---

## Step 2 — Pick a Template

Browse the [community templates](TEMPLATES.md) and choose one that fits your technical stack and the complexity you are aiming for. Most templates are built with React + TypeScript and are designed to be forked and customized.

If no template fits your needs, you can build from scratch and contribute your own template back to the community afterward.

---

## Step 3 — Set Up Your Repository

1. Fork or clone your chosen template.
2. Rename the repository to `better[lguname]` (e.g., `bettersolano`, `betterbacolod`).
3. Set up your repository on GitHub and make it public.

---

## Step 4 — Gather and Publish Data

Start with publicly available data:

- **Officials** — elected and appointed officials, contact details
- **Budget** — annual budget, expenditure reports
- **Projects** — ongoing and completed infrastructure and social programs
- **Ordinances** — recently passed ordinances and resolutions
- **Contact information** — offices, hotlines, social media pages

Data sources include your LGU's official website, the Commission on Audit (COA), the Department of Budget and Management (DBM) Open Data portal, and PhilSys local records.

---

## Step 5 — Choose a Domain (Optional)

You don't need to buy a domain. Every host in [Step 6](#step-6--deploy) gives you a free address, such as `bettercorella.vercel.app`, `[name].netlify.app`, or `[username].github.io`, and that works just as well: the directory lists it like any other domain, and your portal can go `🟢 Active` on it. Many listed portals run on one.

If you want a custom domain later, use the format `better[lguname].org` (e.g., `bettercalauan.org`). The `.org` TLD reflects the civic, non-commercial nature of the project. It costs roughly ₱600–₱900/year through local registrars. You can add it at any time and [update your entry](CONTRIBUTING.md) when you switch.

---

## Step 6 — Deploy

Most templates are deployable for free on:

- [Vercel](https://vercel.com) — best for React/Next/Nuxt projects
- [Netlify](https://netlify.com) — good general-purpose option
- [GitHub Pages](https://pages.github.com) — best for static HTML/CSS sites

---

## Step 7 — Update Your Directory Entry

Once your portal is live, update your entry in this repository from `🔵 Planned` or `🟡 Work in Progress` to `🟢 Active`. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Keeping It Maintained

A transparency portal is only valuable if it stays current. Consider:

- Scheduling quarterly data review sessions
- Recruiting co-maintainers from your local tech community
- Connecting with other Better LGU maintainers in the BetterGov.ph community for support

If you're looking for funding to keep it running, read [`FUNDING.md`](FUNDING.md) before you accept any. It says who you can't take money from, what you must disclose, and how to show you're seeking funding with the `🌱 Seeking Funding` tag.

### Funnel Reports to the Community Discord

Once your portal has a live intake surface (a citizen report or feedback form), you can pipe submissions — citizen reports, feedback, or system logs — into a dedicated channel in the BetterGov.ph Discord via webhook, so the wider community can see and help triage them. This is optional and only relevant after launch.

**Before you request a webhook, your report intake must already be protected against automated abuse.** Webhook access is granted only to portals that can demonstrate this. There is no single required tool — the goal is simply that a bot cannot flood the channel through your form. Common ways to meet the bar:

- A CAPTCHA on the form (Google reCAPTCHA, Cloudflare Turnstile, or similar)
- Edge rate-limiting (e.g. Cloudflare) or application-level throttling on the submit endpoint

When your protection is in place, reach out to the Discord Mod team through the BetterGov.ph community channels — they provision the channel and issue the webhook URL, and make the final call on whether your measures are sufficient.

---

## Need Help?

Open an issue in this repository or reach out through the BetterGov.ph community channels.
