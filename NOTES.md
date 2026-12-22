# Design notes — One Packet, One Genius Upgrade

The upgrade has to feel like a trick a real home cook would steal, not a
chef's garnish. Peanut butter plus chili crisp is the satay-shop shortcut;
the hot noodle water is the unglamorous step that actually makes it a
glossy sauce instead of a paste, so it earns its place in the sentence.
Lime at the end is the one fresh note that keeps the richness from going
flat, and "three pantry jars" sells the genius part: nothing to buy.

Alternatives considered: a soft egg and sesame oil (tasty, but it reads as
standard ramen-shop advice), and crushed peanuts with vinegar (crunch
without the sauce logic). The whisk-into-sauce move is the specific,
repeatable insight, so the line is built around it.

Implementation: pure Node `main.ts`, no dependencies. Writes the line to
`entry.txt` under `MAKEFUN_OUTPUT_DIR` (creating the directory if needed)
and prints the same line to stdout.
