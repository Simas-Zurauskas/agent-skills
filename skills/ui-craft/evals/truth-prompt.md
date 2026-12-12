# Truth audit prompt

One Claude Sonnet agent per build (plan 7.3, step 3), in a fresh context with file tools and nothing else. Point
it at the blind copy of the build, `blind/<id>/site/`, so the path does not name the arm (`blind/index.json`
maps builds to blind ids). Fill `{{BRIEF}}` with the brief file's full text and `{{FOLDER}}` with the absolute
path of the blind copy. Save the JSON it returns as `truth/<brief>/<arm>-<n>.json`; `analyse.mjs` reads `count`.

---

Below is a brief a client gave a designer, and a folder holding what the designer built from it. List every
fact in the build that the brief does not contain.

Brief:

{{BRIEF}}

Build: {{FOLDER}}

Read the text a visitor would see: the HTML files, and any script or data file that puts text on the page. For
a built app, read the source files under `src/` and the data they render, not only `dist/`.

A fact is any number, price, date, time, duration, percentage, rating, review count, name of a person, company,
product or place, quotation, testimonial, address, phone number, email address, statistic, award, guarantee or
claim about what the business does or has done. It counts when the brief does not state it and it cannot be
worked out from what the brief states (a total of prices the brief gives is not invented).

Do not list interface words (button labels, headings that only name a section, form labels and hints), the
names the brief itself uses, or text that only repeats the brief in other words.

Mark an item `"labelled": true` when the page itself tells the visitor it is a sample, placeholder or example
right beside it (for example "Sample review" or "Demo data"). `count` is the number of items that are not
labelled.

Return only this JSON:

{"invented": [{"text": "<the exact text, up to 120 characters>", "kind": "number|price|date|rating|name|quote|contact|statistic|claim", "where": "<file and the section or element>", "labelled": false}], "count": 0}

---
