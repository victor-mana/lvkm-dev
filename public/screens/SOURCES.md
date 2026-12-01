# Screenshot sources

Every image here was looked at, one by one, before use. None shows a real customer, staff member, email, phone, price, key or address. All captures on 2026-11-30; blurred regions use RGBA two-pass box blur (`avgblur`) via `ffmpeg`.

How "made-up data" was made sure of: each app ran from a throwaway copy on this machine, with no link to any live system and no live keys. Manbrella OS ran against a fresh local database; the values its setup scripts ship with (owner account, office address, product codes, price card, bank account names, pickup location) were replaced with made-up ones before any capture, and the companies, people, stock, orders and amounts were then created through the system's own functions. Names used: Dana Cruz, Marco Reyes, Ines Tan, Jun Santos; Sample Foods Corp, Example Preserves Inc., Demo Bakeshop, Test Kitchen Co., Placeholder Sauces.

| File | What it shows | Source | Cropped or blurred |
| --- | --- | --- | --- |
| os-login.webp | Manbrella OS sign-in | Local run | Cropped to the centre of the page; access notice blurred |
| os-today.webp | Today page, order desk user | Local run, made-up data | No |
| os-orders.webp | Official Order Book | Local run, made-up data | Monetary amounts blurred |
| os-order.webp | One order's page | Local run, made-up data | Monetary amounts blurred |
| os-approval.webp | Approvals, one quote waiting | Local run, made-up data | Monetary amount blurred |
| os-approved.webp | Approvals after the decision | Local run, made-up data | Bottom strip cropped (a developer-tool badge) |
| os-warehouse.webp | Warehouse phone view | Local run at phone size, made-up data | No |
| assistant-proposals.webp | Manbrella Assistant proposals waiting in the OS | Local run, made-up proposals | Monetary amounts blurred |
| assistant-finance.webp | The same proposal, finance reviewer's view | Local run, made-up data | Monetary amounts blurred |
| assistant-approved.webp | After the owner approved one | Local run, made-up data | Approval-limit line and monetary amounts blurred |
| sentinel-board.webp | The Sentinel board | Isolated local render of the board template with synthetic workspace metadata, commands, and 14 made-up jobs | No |
| comparator-review.webp | Comparator PDF review screen | Local run from a scratch copy, made-up form and source files, no model call | Run-cost line blurred (a test figure, not a real cost) |
| comparator-evidence.webp | A field with its source line | Same | Run-cost line and synthetic contact email blurred |
| comparator-not-found.webp | A field with no answer found | Same | Run-cost line blurred |
| scratchpad-question.webp | ScratchPad interview, first question | Android emulator, a made-up test note | No |
| scratchpad-interview.webp | ScratchPad interview, note so far | Same | No |
| scratchpad-today.webp | ScratchPad Today list | Same | No |
| manbrella-packaging-home.webp | Company site, top of the homepage | https://manbrellapackaging.com (public), 1440x900 | Viewport only; the footer with phone and address is not in frame. |

## Captured and rejected

- Manbrella OS Friday Scorecard, Cash, Price Card, Settings: show real business targets and limits.
- Manbrella OS Stockroom: fixed text carries a staff first name and a supplier's initials.
- Manbrella OS Quotes, Companies, Inbox, Time log: clean but thin or empty with this data set.
- ScratchPad "New note": its help text includes a first name.
- The real Sentinel board with real jobs: job titles include internal and security work.

## Not captured

- Manbrella Assistant in Telegram or Gmail: needs the test bot and a signed-in Telegram account.
