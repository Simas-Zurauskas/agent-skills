# Migration notes

## v15

- No ID is retired or renumbered. Gained obligations: SIM1–SIM5, SIM7, TEST1, TEST3, TEST4, TEST6,
  TEST7, ARC1, ARC2, COM1–COM3, TOOL1, TOOL2, TOOL5, TS1–TS3, SEC1–SEC7, BUILD1–BUILD4, CFG2, CFG3,
  PRIV1, PRIV3, DATA1, DATA2, DATA4, DATA6, PERF1, PERF2, PERF4, PERF5, RES1–RES5, API2, API3, OBS2,
  WEB1–WEB3, MOB1, MOB3, MOB5, AI1–AI3, AI5, PYTYPE1–3, PYPKG1–3, PHPTYPE3, PHPPKG1, PHPRUN2–3; a
  failure of a new obligation is a new finding, never `regressed`.
- Moved (cite both IDs, keep the report ID): weakened gates TEST7 to TEST9, CSRF WEB2 to SEC7, mass
  assignment API2 to SEC4, timing-safe comparison PHPTYPE3 to SEC3, installed-client contracts MOB3
  to API3, billable timeouts RES3 and AI4 to DATA4.
- Removed or relaxed, so a finding resting on one is `rule-changed`: SIM2 saying research was
  unavailable; COM1 a reason per suppression (now the error it silences); TEST4 diagnostic names and
  messages; TEST6 documented service or device prerequisites; TEST7 measured test-speed claims;
  TEST8 the meta-test ban; CFG2 the list of exposure channels; BUILD3 keeping the authorized release
  process; WEB1 server refresh semantics; WEB3 focus movement and assistive technology; AI5 recorded limits.
- Opt-in presets report more after updating: Ruff extends its defaults (0.16 or later), mypy adds
  four error codes, PHPStan wants a comment on every ignore and rejects `@phpstan-ignore-line` and
  `-next-line`, ESLint flags floating promises and thrown non-errors.

## v10

v10 merged eng-rulebook v9 and eng-rulebook-lean v3 into this skill, with no lean skill or redirect,
and renumbered the guides: old numeric section references are not check IDs. `profile` is retired:
use existing project facts and ask only for consequential information the code cannot establish.
