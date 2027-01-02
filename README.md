![Muhammad Raffi Windarto · Software engineer in Osaka, Japan](assets/osaka.svg)

[Portfolio (EN / 日本語)](https://raffi.is-a.dev/) · [Wantedly](https://www.wantedly.com/id/raffi_windarto) · [LinkedIn](https://www.linkedin.com/in/muhammad-raffi-windarto-520aa2330/)

I’m **Muhammad Raffi Windarto**, a software engineer in Osaka. I build internal web apps, kintone workflows and API integrations. I like designing the moment when automation pauses and someone needs to decide what happens next.

## [Rei Ops Room](https://github.com/Wallens11/rei-ops-room)

I built a 3D office to see which coding sessions need my attention without switching between terminals. Each agent represents a Codex or Claude Code session. When one pauses, I can select the agent to see what it needs. GitHub tasks require approval before they run.

<p align="center">
  <a href="https://github.com/Wallens11/rei-ops-room/blob/v0.4.0/public/rei-ops-room-demo.mp4"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Wallens11/rei-ops-room/v0.4.0/public/safe-demo.jpg">
    <img src="assets/rei-hq.webp" width="100%" alt="Rei HQ in Safe Demo mode. The camera follows a Codex agent as it walks between desks.">
  </picture></a>
</p>

[Watch the demo](https://github.com/Wallens11/rei-ops-room/blob/v0.4.0/public/rei-ops-room-demo.mp4) · [Docker v0.4.0](https://github.com/Wallens11/rei-ops-room/releases/tag/v0.4.0) · [Still image](https://github.com/Wallens11/rei-ops-room/blob/v0.4.0/public/safe-demo.jpg)

This clip uses simulated events from **Safe Demo**. The local dashboard follows real sessions.

## More projects

<p align="center">
  <a href="https://raffi.is-a.dev/case-studies/kakeibo"><img src="assets/kakeibo.svg" width="49%" alt="Kakeibo, a budget calendar from the 25th to the 24th"></a>
  <a href="https://github.com/Wallens11/kintone-ops-automation-kit"><img src="assets/kintone.svg" width="49%" alt="kintone Ops Automation Kit, from record checks to notifications"></a>
</p>

I built **[Kakeibo](https://raffi.is-a.dev/case-studies/kakeibo)** around a pay cycle that runs from the 25th to the 24th. It shows which bills are still due and how much I can spend today. [Try the receipt demo](https://raffi.is-a.dev/demos/kakeibo).

The **[Kintone Ops Automation Kit](https://github.com/Wallens11/kintone-ops-automation-kit)** uses sample records to show how to catch missing fields before saving, notify Slack when a status changes and clean up a CSV before import.

## Integration and access control

- [kintone and LINE](https://github.com/Wallens11/kintone-line-workflow-starter) verifies webhook signatures before updating records.
- [Record Sync Engine](https://github.com/Wallens11/record-sync-engine) handles webhook updates across Zendesk, HubSpot and Slack.
- [Secure Record Viewer](https://github.com/Wallens11/secure-record-viewer) shares selected records through a token link and keeps credentials on the server.
- [Supabase multi-tenant starter](https://github.com/Wallens11/supabase-multi-tenant-starter) combines PostgreSQL row-level security with role-based access in Next.js.

## Tech stack

| Area | Tools I use |
| --- | --- |
| Web and mobile | TypeScript, React, Next.js, React Native, Expo |
| Backend and data | Node.js, PostgreSQL, Supabase, Google Cloud |
| Automation and visualization | kintone, GitHub Actions, Docker, Three.js |

I use AI coding tools for implementation and review. Before a release, I check the main workflow and what happens when a step fails.

## Contributions

<sub>Activity covers the past 12 months. Repository counts, stars and [language shares by code size](.github/scripts/profile-cards.mjs) cover my public repositories, excluding forks.</sub>

<p align="center">
  <a href="https://github.com/Wallens11/Wallens11/actions/workflows/profile-cards.yml"><img src="https://raw.githubusercontent.com/Wallens11/Wallens11/profile-cards/stats.svg" alt="GitHub Stats for Wallens11, including commits, pull requests, issues, reviews, repositories and stars"></a>
  <a href="https://github.com/Wallens11?tab=repositories"><img src="https://raw.githubusercontent.com/Wallens11/Wallens11/profile-cards/languages.svg" alt="Top Languages by bytes of code in my public repositories"></a>
</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/Wallens11/Wallens11/output/snake.svg"><img src="https://raw.githubusercontent.com/Wallens11/Wallens11/output/snake.svg" alt="A mint snake tracing my GitHub contributions above the Osaka skyline"></a>
</p>

[How the animation works](.github/workflows/generate-snk.yml) · [Project inquiries](mailto:raffiwindartobisnis@gmail.com)
