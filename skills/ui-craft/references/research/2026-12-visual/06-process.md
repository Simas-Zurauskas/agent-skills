# 06. Getting rich design out of a builder

Read on 2026-12-28. Basis: one owner's own design rounds (briefs, feedback and screenshots; see note 01), vendor
guidance and practitioners' reports. Each round changed several things at once and nothing was controlled, so the
rounds show direction, not proof. **No controlled test was found of image references against words, of best-of-several
then refine, or of picture first against code first.**

## Findings

**f1. Picture first, alone, then the page.** The portfolio round that asked for this produced a pick (note 01, f15,
with its counter-evidence). A later brief of 651 words asked for one spectacular moving object a page and produced
the favourite. In one learning-platform round the three directions with a photograph, a 3D object or a dark lit scene
looked strongest. Impeccable 4.0.4 found heroes being downgraded to "silhouette in SVG" and now rules that "figures,
objects, and lit material are raster whatever the stack, while geometry and motion stay vector" (IMP).

**f2. Ask for more, in the builder's own message.** "On visual tasks… Claude Opus 5.6 keeps its work simple unless you
ask for more." One line in the user message, "Make visuals look better", improved most visuals for about 15 to 40% more
output tokens (ANT-56). That a line in the brief works better than one inside a skill file is judgement.

**f3. Say what to make; few bans.** Evidence from the rounds: note 01, f23. "'Avoid a generic AI look' mostly swaps one
default for another" (ANT-55). "Being nagged on every edit measurably made models play safe" (IMP). Against: a short
list of named, countable patterns does remove those patterns (../2026-12). The limit of eight traps is judgement.

**f4. One lead, not a committee, by default.** A round with four proposers and a brief of 8,400 words was called noisy
and tasteless; rounds from one lead with briefs of 1,827 and 221 words were picked. The second of those relit an
earlier pick. Against: a proposer test gave more distinct cards; it did not measure beauty. References shown before
ideas narrow ideas (N = 60, ../2026-12), hence the order ideas, references, cards, which is judgement.

**f5. Show the level as pictures at every pass.** Naming a product should set the quality bar "instead of fixing the
style" (IMP). Published write-ups agree that a reference image is the largest single improvement; that is practice, not
measurement.

**f6. A short reading list.** The ui-craft files a builder was sent to read came to 16,701 words. Stories get worse as
constraints rise from 7 to 39 (CS4: stories, not design). Against: some rounds the owner preferred also had heavy
reading, one with a 4,156-word brief. About 4,500 words is judgement.

**f7. Look at one direction before building the rest.** One round spent 2 h 40 min and 4.2 million tokens before the
owner called it dull; one rewritten brief and a 27-minute pass fixed it.

**f8. Raise, then repair.** Anthropic ran 5 to 15 passes and sometimes preferred a middle one (ANT-HAR); earlier notes
put most of the gain in the first three. Hence: keep every pass and return the best.

**f9. The critic is an art director first.** Anthropic weighted design quality and originality above craft and gave the
same criteria to generator and evaluator (ANT-HAR). Model judges agree with designers about 60 to 77% of the time and
are lenient (../2026-12), so the critic compares and explains and the owner picks.

**f10. Decide what is big and what is hidden before design.** One redo that added a priority order worked; the round
that showed every sentence at once read as noise.

**f11. Working screens get a visual moment too.** Impeccable changed its rule so that working screens "commit to a real
palette", keep standard controls and add one signature detail, and reports that blind ratings of dashboard and tool
comps improved (IMP). In its blind ratings, generated images of working screens "scored well below code builds", while
landing pages keep the image route.

**f12. High effort, not maximum, for builders.** OpenAI says low and medium reasoning "often lead to stronger front-end
results" for its own model (OAI). Nothing tests Opus 5.6 on design.

**f13. Vary the ambition words.** Naming "museum quality" pushed results toward one look (ANT-HAR). Unguided "bolder"
gives gradients and neon, and "an adjective with nothing behind it is just a nice apostrophe" (LATENT).

**A caution.** Earlier notes record blind tests where conventional pages that fit their category won and louder pages
lost. That supports depth and finish over strangeness.

## Sources, read 2026-12-28

| Key | Source |
| --- | --- |
| IMP | Impeccable changelog, impeccable.style/changelog: 4.0.0 (2026-07-21), 4.0.4 (07-29), 4.4.0 and 4.5.0 (10-01), 4.5.2 (10-09), 4.9.0 (11-12). The vendor's own tests; methods not published in full |
| ANT-56 | Anthropic, [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) |
| ANT-55 | Anthropic, [Prompting Claude Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) |
| ANT-HAR | Anthropic, [Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps), 2026-03-24 |
| OAI | OpenAI, [Designing delightful frontends with GPT-5.4](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) |
| CS4 | arXiv [2410.04197](https://arxiv.org/abs/2410.04197) |
| LATENT | Latent Space, [interview on design skills](https://www.latent.space/p/skill-engineering-design), 2026-07-02 |

## Not checked

Whether any single change causes better results. The new brief and prompts had not been run when this was written. What
the leaner round costs in tokens or time. The original sources of the earlier notes were not read again.
