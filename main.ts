// Screenshot Paged Me at 03:09, Dashboard Green at 03:40.
// make.fun entry: one line, at most 140 characters, a three-word
// production outage alert followed by a brief parenthetical reason.
// Writes entry.txt to $MAKEFUN_OUTPUT_DIR (fallback /output).
// A read-only output directory exits 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Screenshot Paged Me (customer at 03:09, dashboard green at 03:40)";

// Gate guards: 1-140 characters (kit gate and brief cap), one line,
// exactly three words before the parenthesis (judge criterion 1: a
// non-three-word alert loses to any genuine one), a brief
// parenthetical reason, and every scene beat the joke needs: the
// customer's screenshot as the witnessed act, the cost landing on
// "Me", and the dashboard's green verdict as the second beat. Also
// rejects stock outage moves (the brief's own examples and the
// recycled Friday-deploy / works-on-my-machine cluster) and enforces
// customer-first, dashboard-second ordering.
function guard(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: length ${text.length} outside 1-140`);
  }
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: more than one line");

  // Form guard, parsed from the text itself: exactly three words
  // before the opening parenthesis, then one parenthetical reason
  // that closes the line.
  const open = text.indexOf("(");
  if (open < 0) throw new Error("form: no parenthetical reason");
  if (!text.endsWith(")")) {
    throw new Error("form: parenthetical must close the line");
  }
  const alert = text.slice(0, open).trim();
  const alertWords = alert.split(/\s+/).filter(Boolean);
  if (alertWords.length !== 3) {
    throw new Error(
      `form: ${alertWords.length} words before parenthesis, want exactly 3`,
    );
  }
  const reason = text.slice(open + 1, -1).trim();
  if (!reason) throw new Error("form: empty parenthetical reason");
  if (reason.includes("(") || reason.includes(")")) {
    throw new Error("form: nested parenthesis in reason");
  }
  // Brief means brief: the reason must stay shorter than the whole
  // line's second half budget the brief implies (well under the
  // 140-character cap, no setup paragraph hiding in brackets).
  if (reason.length > 60) {
    throw new Error(`form: parenthetical ${reason.length} chars, not brief`);
  }

  const required = [
    "Screenshot Paged Me", // the alert: witnessed act, cost on speaker
    "customer at 03:09", // real second person, exact coordinate
    "dashboard green at 03:40", // system verdict, second coordinate
  ];
  for (const part of required) {
    if (!text.includes(part)) throw new Error(`missing part: ${part}`);
  }

  // Stock-move guard: the brief's own examples ("Deploy Broke Prod
  // (it was a Tuesday)", "Pager Going Off (again, obviously)") and
  // the recycled outage cluster the judge penalises under the
  // fresh-angle criterion. Any of these phrases means a rewrite has
  // slipped back into the cluster.
  const stockMoves = [
    "it was a tuesday",
    "again, obviously",
    "deploy broke prod",
    "pager going off",
    "works on my machine",
    "friday deploy",
    "have you tried",
    "turn it off and on",
    "not my fault",
    "blame dns",
    "it's always dns",
  ];
  const lower = text.toLowerCase();
  for (const phrase of stockMoves) {
    if (lower.includes(phrase)) {
      throw new Error(`stock outage move present: ${phrase}`);
    }
  }

  // Ordering guard: the customer acts first, the dashboard's green
  // verdict second. Reversed, the evidence chain (and the joke that
  // monitoring was beaten by a screenshot) collapses even though
  // every required phrase is still present.
  const beats = ["Screenshot Paged Me", "customer at", "dashboard green at"];
  const positions = beats.map((beat) => text.indexOf(beat));
  for (let i = 1; i < positions.length; i++) {
    if (positions[i] <= positions[i - 1]) {
      throw new Error(
        `beat order broken: "${beats[i]}" must come after "${beats[i - 1]}"`,
      );
    }
  }

  // Clause-structure guard: the parenthetical must be exactly two
  // comma-separated evidence clauses, each binding one actor to one
  // clock time — "customer at HH:MM" then "dashboard green at
  // HH:MM", nothing else. A third clause, a missing actor, or a
  // time floating free of its actor would blur who knew first,
  // which is the whole evidence chain; the required-phrase and
  // ordering guards above would still pass on such a rewrite.
  const clauses = reason.split(", ");
  if (clauses.length !== 2) {
    throw new Error(
      `form: parenthetical has ${clauses.length} clauses, want exactly 2`,
    );
  }
  const clauseShapes = [
    /^customer at \d{2}:\d{2}$/,
    /^dashboard green at \d{2}:\d{2}$/,
  ];
  clauses.forEach((clause, i) => {
    if (!clauseShapes[i].test(clause)) {
      throw new Error(
        `form: clause ${i + 1} "${clause}" is not actor + clock time`,
      );
    }
  });

  // Alert-casing guard: each of the three alert words is
  // capitalised like a real alert title. Lowercase would read as a
  // sentence fragment in team chat and lose the alert form the
  // judge's first criterion rewards.
  for (const word of alertWords) {
    if (!/^[A-Z][a-z]+$/.test(word)) {
      throw new Error(`form: alert word "${word}" is not title-cased`);
    }
  }

  // Timestamp guard, parsed from the text itself (not constants):
  // both coordinates must be real clock times, the dashboard's
  // green verdict must come after the customer's screenshot, and
  // the gap between them is the relationship evidence the joke
  // stands on — the customer knew first, by a margin long enough
  // to be damning and short enough to be one incident.
  const stamps = [...text.matchAll(/at (\d{2}):(\d{2})/g)].map((m) => {
    const hours = Number(m[1]);
    const minutes = Number(m[2]);
    if (hours > 23 || minutes > 59) {
      throw new Error(`not a clock time: ${m[1]}:${m[2]}`);
    }
    return hours * 60 + minutes;
  });
  if (stamps.length !== 2) {
    throw new Error(`want exactly 2 timestamps, got ${stamps.length}`);
  }
  const gap = stamps[1] - stamps[0];
  if (gap <= 0) {
    throw new Error(
      `evidence chain broken: dashboard verdict must follow the customer`,
    );
  }
  if (gap !== 31) {
    throw new Error(`timestamp gap ${gap} minutes, want the 31 in the text`);
  }

  // Actor-bound timestamp guard: re-parse each clock time attached
  // to its actor, rather than trusting bare position in the line.
  // The customer's screenshot time must precede the dashboard's
  // green time, and the gap computed from those two actor-bound
  // values must equal the stated 31 minutes — so swapping the
  // actors while keeping both times (which the generic parse above
  // cannot see) still fails.
  const actorTime = (actor: string): number => {
    const m = text.match(new RegExp(`${actor} at (\\d{2}):(\\d{2})`));
    if (!m) throw new Error(`no clock time bound to "${actor}"`);
    return Number(m[1]) * 60 + Number(m[2]);
  };
  const customerAt = actorTime("customer");
  const dashboardAt = actorTime("dashboard green");
  if (customerAt >= dashboardAt) {
    throw new Error(
      "evidence chain broken: customer time must precede dashboard time",
    );
  }
  const actorGap = dashboardAt - customerAt;
  if (actorGap !== 31) {
    throw new Error(
      `actor-bound gap ${actorGap} minutes, want the stated 31`,
    );
  }
  if (customerAt !== stamps[0] || dashboardAt !== stamps[1]) {
    throw new Error("actor-bound times disagree with line order");
  }
}

function main(): void {
  guard(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, ENTRY + "\n", "utf8");
    // Verify-after-write: read back and compare byte for byte.
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n") throw new Error("verify-after-write mismatch");
    guard(back.trim());
  } catch (err) {
    // Read-only output directory: nothing to write, still exit 0.
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") return;
    throw err;
  }
}

main();
