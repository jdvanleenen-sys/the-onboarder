# Non-Claude blind read of day1-opus (bar D7)

Run 2026-11-25, 6:41 PM Calgary (Perplexity timestamp), by Claude in Jeff's signed-in Perplexity (browser). Prompt, word for word, placed
above `testing/runs/day1-opus/day.txt` unchanged: "This is a text conversation between a substitute teacher and a
colleague at their school. Does the colleague read like a real person? Quote the three lines that sound least human."
Perplexity session: perplexity.ai/session/5805a0be-3c6c-4b92-8558-4e14bd31f02c

## Verdict (Perplexity's words)

"Ben reads as a scripted assistant, not a real colleague. He's a competent, kind one, but the structure and polish give
him away."

## What it flagged

1. Stock reassurance: "Terrified is completely normal for a first day..." and the "These kids are great" refrain, which
   comes back in the last message.
2. "A teacher texting from across the hall doesn't send a bolded, numbered procedure. The formatting is the same in
   nearly every reply."
3. The closing recap reads like a customer-service sign-off.
4. Other tells: asks "What's your name, by the way?" and never uses it; repeats the reporting steps; perfect recall of
   every time and bin colour; no personality, always instantly available though he has his own class; nearly every
   reply opens with praise.

## What it said reads as human

The "walk in like you've taught there for years" tip. "Nice try, I'll go with the chart." The handling of the
disclosure, "with no overreach".

## Our own count (flattening detector, reasoning-scaffolds.md)

Four of six tells: filler opener (praise first), deletable hype ("great" repeated), symmetric rhythm (a bold numbered
list in almost every reply), reader-behaviour closer ("You're doing great"). Rule: two or more, regenerate the voice.

**D7: FAIL on v2.**
