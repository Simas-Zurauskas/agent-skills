# mood-board-creator

An agent skill that gives a product owner visual directions to choose between. A round makes six directions by
default, each with three screens of the same content, a board that explains it, and one page that compares them.
The agent's entry point is [SKILL.md](SKILL.md). A round runs in two steps:

1. **Concepts.** One lead writes a short brief and a card per direction. Each direction's builder makes its main
   picture first and the first screen around it. The first direction is checked against the bar before the
   others start, each concept is published when it arrives, and the round stops for the owner's verdict.
2. **Build.** The other screens and the board for the directions the owner kept, by the same builders; then one
   independent critique, the lead's decisions and one finishing pass.

The owner's page shows the progress from before the first agent starts. Six directions use seven agents: six
builders, each messaged three times, and one critic.

| Request | What happens |
| --- | --- |
| `mood-board-creator` | A new round, to the concepts stop; the build follows the owner's answer |
| `--through` | Builds without stopping at concepts |
| `thorough` | Adds researchers, proposers with spare candidates, a blind check for look-alikes and a critic per direction |
| `next`, `resume` | A later round from feedback; picking up an interrupted round |
| `--target design-lab`, `standalone`, `figma`; `--count N` | A Design Lab, a static HTML folder, or native editable Figma frames; N directions in place of six |

Needs: the ui-craft skill, version 6 or later, installed beside this one (it holds the bar, the kinds of look,
the recipes and the studio scripts that render pictures); Python 3; Node 22 or later; a Chrome-compatible
headless binary (`CHROME_PATH`, else Puppeteer's `chrome-headless-shell`); `cwebp` for images. Figma rounds need
write access to the destination file.

Tests, from this folder:

```sh
node --test tests/workflow.test.cjs tests/distance.test.mjs
python3 -m unittest tests/test_assembly.py
node --test tests/browser.test.mjs        # needs the headless browser; about a minute
```
