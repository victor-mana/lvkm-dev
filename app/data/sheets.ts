// Spec-sheet content and callout geometry. Every claim here comes from the
// project's own repository docs; see public/screens/SOURCES.md for images.

export type Side = "L" | "R";

type RawCallout = { side: Side; x: number; y: number; title: string; text: string };

type Figure =
  | { kind: "image"; src: string; alt: string }
  | { kind: "schematic"; name: "os" | "assistant" }
  | { kind: "pending"; title: string; text: string };

type RawSheet = {
  id: string;
  kicker: string;
  name: string;
  status: string;
  stack: string;
  summary: string;
  link?: { href: string; label: string };
  rect: { x: number; y: number; w: number; h: number };
  tall?: boolean;
  figure: Figure;
  callouts: RawCallout[];
};

export type Callout = {
  key: string;
  n: number;
  side: Side;
  title: string;
  text: string;
  path: string;
  tickX: number;
  labelY: number;
  markerX: number;
  markerY: number;
};

export type Sheet = Omit<RawSheet, "callouts"> & { callouts: Callout[] };

export const VIEW_W = 1200;
export const VIEW_H = 600;

const raw: RawSheet[] = [
  {
    id: "os",
    kicker: "Internal platform · packaging distribution",
    name: "Manbrella OS",
    status: "Internal · login required",
    stack: "Next.js · TypeScript · Supabase · Vercel",
    summary:
      "The operating system for a packaging business: commission and stocking orders, inventory, approvals. It tells each person the next thing to do.",
    link: { href: "https://os.packagingexpertsgroup.com", label: "os.packagingexpertsgroup.com" },
    rect: { x: 300, y: 70, w: 600, h: 460 },
    figure: { kind: "schematic", name: "os" },
    callouts: [
      { side: "L", x: 46, y: 20, title: "Next step, always", text: "Every order shows the one thing that has to happen next, and whose job it is." },
      { side: "L", x: 9, y: 46, title: "Roles see their rows", text: "Row-level security in the database. Staff read only what their role allows." },
      { side: "R", x: 98, y: 33, title: "Approvals that hold", text: "Releases wait for the right approver. Every write goes through a checked server function." },
      { side: "R", x: 86, y: 46, title: "Safe to tap twice", text: "Each write carries a retry key, so a double tap never makes a double order." },
      { side: "L", x: 2, y: 93, title: "History you cannot edit", text: "Stock and money records are append-only. Corrections are new lines, not rewrites." },
    ],
  },
  {
    id: "assistant",
    kicker: "Email and chat assistant",
    name: "Manbrella Assistant",
    status: "Internal project",
    stack: "Bun · TypeScript · Python · Docker · Claude Code",
    summary:
      "Staff ask it for drafts, lookups and documents on Telegram and Gmail. It does the legwork. People keep the send button.",
    rect: { x: 300, y: 70, w: 600, h: 460 },
    figure: { kind: "schematic", name: "assistant" },
    callouts: [
      { side: "L", x: 50, y: 17, title: "Two front doors", text: "Telegram and Gmail. Only people on the guest list get an answer." },
      { side: "L", x: 30, y: 44, title: "Drafts, not sends", text: "The model writes drafts and proposals. It has no tool to send or approve." },
      { side: "L", x: 13, y: 70, title: "Buttons with no AI", text: "A separate gateway owns every channel, button and send." },
      { side: "R", x: 95, y: 30, title: "Need-to-know by role", text: "The warehouse role never sees prices, amounts or terms." },
      { side: "R", x: 60, y: 4, title: "Locked box", text: "Runs in a locked-down container with an outbound firewall. A safety test suite gates every deploy." },
    ],
  },
  {
    id: "comparator",
    kicker: "Local tool for compliance paperwork",
    name: "Comparator PDF",
    status: "Working prototype",
    stack: "Python · Next.js · SQLite",
    summary:
      "Fills PDF forms from your own files and shows where every answer came from. Supplier questionnaires, spec declarations, KYC forms.",
    rect: { x: 300, y: 112, w: 600, h: 375 },
    figure: { kind: "pending", title: "Screenshot pending", text: "Captured from synthetic sample forms, checked before use." },
    callouts: [
      { side: "L", x: 22, y: 30, title: "Drop in the form", text: "The PDF a customer, auditor or bank sent you." },
      { side: "L", x: 22, y: 70, title: "Answers from your files", text: "It finds each value in your spec sheets, past forms and certificates." },
      { side: "R", x: 74, y: 22, title: "Receipts on every field", text: "Each suggestion sits next to the exact place it came from." },
      { side: "R", x: 74, y: 52, title: "Flags the risky ones", text: "Unclear or risky fields are marked for a closer look." },
      { side: "R", x: 60, y: 86, title: "Stays on your machine", text: "Runs locally. A build check proves it makes no outside connection." },
    ],
  },
  {
    id: "sentinel",
    kicker: "Software delivery pipeline",
    name: "Sentinel",
    status: "In daily use · template going public",
    stack: "Python · Git worktrees · Claude Code, Codex, Antigravity",
    summary:
      "The factory that builds and checks everything above. Every job goes through the same four gates, and every gate leaves a paper trail.",
    rect: { x: 300, y: 112, w: 600, h: 375 },
    figure: { kind: "pending", title: "Screenshot pending", text: "Taken from the public template board with sample jobs only." },
    callouts: [
      { side: "L", x: 20, y: 22, title: "Four stages", text: "Intake, Spec, Build, Ship. Every job takes the same road." },
      { side: "L", x: 20, y: 60, title: "One-word gates", text: "Each gate answers ACCEPT, PASS or APPROVE, or says why not." },
      { side: "R", x: 78, y: 24, title: "Every step writes a file", text: "A fresh session can pick up any job from its files alone." },
      { side: "R", x: 78, y: 62, title: "Checked by someone else", text: "Independent reviewers check each build. Scripted checks run first and block on failure." },
    ],
  },
  {
    id: "scratchpad",
    kicker: "Android app",
    name: "ScratchPad",
    status: "In development",
    stack: "Kotlin · Jetpack Compose · LiteRT-LM",
    summary: "Voice scratch paper for ideas that show up while you drive. The AI runs on the phone itself.",
    rect: { x: 470, y: 20, w: 260, h: 560 },
    tall: true,
    figure: { kind: "pending", title: "Screenshot pending", text: "From the emulator with test notes only." },
    callouts: [
      { side: "L", x: 50, y: 12, title: "“Hey ScratchPad”", text: "Say the wake word and talk. It writes it down word for word." },
      { side: "L", x: 30, y: 62, title: "AI on the phone", text: "Gemma 4 runs on the device. No internet needed." },
      { side: "R", x: 70, y: 40, title: "Asks the next question", text: "It asks follow-ups and links the note to earlier ones." },
      { side: "R", x: 70, y: 86, title: "Reads back first", text: "Reminders, messages and calls happen only after it reads the action back and you say yes." },
    ],
  },
];

const LABEL_GAP = 165;
const LEFT_TICK = 286;
const RIGHT_TICK = 914;

function layout(sheet: RawSheet): Sheet {
  const { rect } = sheet;
  const bySide = (side: Side) => sheet.callouts.filter((c) => c.side === side).sort((a, b) => a.y - b.y);
  const ordered = [...bySide("L"), ...bySide("R")];
  const callouts = ordered.map((c, i): Callout => {
    const group = c.side === "L" ? bySide("L") : bySide("R");
    const slot = group.indexOf(c);
    const labelY = Math.max(70, Math.min(530, VIEW_H / 2 + (slot - (group.length - 1) / 2) * LABEL_GAP));
    const mx = rect.x + (rect.w * c.x) / 100;
    const my = rect.y + (rect.h * c.y) / 100;
    const rise = Math.abs(my - labelY);
    const tickX = c.side === "L" ? LEFT_TICK : RIGHT_TICK;
    const bend = c.side === "L" ? Math.max(rect.x, mx - rise) : Math.min(rect.x + rect.w, mx + rise);
    return {
      key: `${sheet.id}-${i}`,
      n: i + 1,
      side: c.side,
      title: c.title,
      text: c.text,
      path: `M${tickX} ${labelY} H${bend} L${mx} ${my}`,
      tickX,
      labelY,
      markerX: c.x,
      markerY: c.y,
    };
  });
  return { ...sheet, callouts };
}

export const sheets: Sheet[] = raw.map(layout);
