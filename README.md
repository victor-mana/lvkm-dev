# lvkm.dev

Victor Manalang’s professional portfolio and AI software showcase. The site introduces his work to founders who need a working AI prototype, gives prospective clients and remote teams concrete work samples, and provides a home for sanitized public demos.

## Goals

- Turn one repetitive email or spreadsheet process into a prototype a founder and their team can try.
- Use fixed-scope freelance engagements to build external case studies and support future project-based, recurring, or remote work. Explore reusable micro-apps where the same problem recurs.
- Explore small scoped automations and prototypes for repetitive workflows. Pricing, scope tiers, and service commitments stay in draft until approved.
- Document operating decisions such as human approval, access boundaries, and traceability using synthetic examples. Publish reusable, rebrandable demos with a clean way to reset to the generic version.
- Build BetterManda.org as a separate civic project for finding Mandaluyong services and local information.

## Projects

| Project | Status | Summary |
| --- | --- | --- |
| Manbrella OS | Internal platform | Packaging operations software for orders, inventory, and approvals. |
| [Manbrella Packaging](https://manbrellapackaging.com) | Public website | Company site for Manbrella Packaging Experts / Manbrella Corporation. |
| Manbrella Assistant | Internal project | Email and messaging assistant whose requests appear as proposals in Manbrella OS. |
| BetterManda.org | Planned | Mandaluyong services directory inspired by [BetterGov.ph](https://github.com/bettergovph/bettergov). |
| Comparator PDF | Working prototype | PDF form filler that shows the source line for each suggested value. |
| Sentinel | In daily use | Software delivery pipeline: Intake, Spec, Build, Ship with file-based gates. |
| ScratchPad | In development | Android voice scratch paper that shapes notes through follow-up questions. |

The homepage opens with screens of Manbrella OS, then a click-through (`app/components/PreviewClicker.tsx`, steps in `app/data/flows.json`) that walks through each system. Each product screenshot is captured from a local run or an isolated synthetic copy on made-up data, with prices and sensitive fields redacted (the Manbrella Packaging thumbnail is captured from the public company site); sources, crops, redactions and rejected images are listed in `public/screens/SOURCES.md`. Only inspected, sanitized images go in `public/`. The internal platform has no public address and is not linked. Review notes are in `docs/design-review-fable.md`; copy that waits for approval is in `docs/copy-draft.md`.

## Planned public code showcases

- **Manbrella OS and Assistant.** A white-label operations and assistant demo using synthetic data, with a brand and terminology glossary, isolated customer themes, and a reset procedure.
- **Sentinel v2.** A portable software-delivery workflow template with scripted checks, review stages, and an example project.
- **Comparator PDF.** A PDF form-filling demo with source citations and synthetic documents.
- **ScratchPad.** An Android demo for voice capture and follow-up note shaping.
- **Later candidates.** VSense dashboard and cost tracking, SkillLab evaluation sandbox, Gemma/GPT-OSS local model routing, Jev integrations, generic MyHarness workflow and evaluation components, generic agent standards, and a coffee savings calculator.

Public releases need review of source, assets, fixtures, and Git history for private material before links are added.

Placeholder public repositories (README only, no code yet) exist under `victor-mana`: `ops-platform-showcase`, `approval-gateway-assistant`, `sentinel-factory-template`, `pdf-form-comparator`, `scratchpad-android`. The site links them only after their sanitized code is published. Licence for all public code: all rights reserved, source visible for viewing only.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to verify the production build. The site uses Next.js App Router, TypeScript, plain CSS (with Tailwind's reset), and requires no environment variables. The intake form prepares a copyable plain-text brief until a form backend is chosen.
