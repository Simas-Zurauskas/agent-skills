# mood-board-creator

An agent skill that gives a product owner visual directions to choose between. A round makes six directions by
default, each with three screens of the same content, a board that explains it, and one page that compares them.
The agent's entry point is [SKILL.md](SKILL.md). A round runs in two steps:

1. **Concepts.** Eight candidates, each one finished hero screen and a style tile. A check on the rendered screens
   removes look-alikes, and the round stops for the owner's verdict.
2. **Build.** The other screens and the full board for the candidates the owner kept, then one independent
   critique and a rework or repair of what it finds.

Six directions with four repairs take 17 agent runs to the concepts stop and 28 in all. The Workflow scripts add a
selector agent (18 and 29) and, without a publishing callback, ten publisher agents (39).

| Request | What happens |
| --- | --- |
| `mood-board-creator` | A new round, to the concepts stop; the build follows the owner's answer |
| `--through` | Builds without stopping at concepts |
| `thorough` | Adds a critic per direction and a second distance check |
| `next`, `resume` | A later round from feedback; picking up an interrupted round |
| `--target design-lab`, `standalone`, `figma`; `--count N` | A Design Lab, a static HTML folder, or native editable Figma frames; N directions in place of six |

Needs: the ui-craft skill, version 5 or later, installed beside this one; Python 3; Node 22 or later; a
Chrome-compatible headless binary (`CHROME_PATH`, else Puppeteer's `chrome-headless-shell`); `cwebp` for images.
Figma rounds need write access to the destination file.
