---
name: run-ha-veolia-compteur-card
description: Run, start, drive and screenshot the Veolia Compteur card in a real Home Assistant, together with its integration and fictional data. Use to check a change to the card for real, on desktop or phone, take screenshots, reproduce a display or scroll bug, or run the tests.
---

The card and the integration run together, from one environment kept in the integration's repository.
Clone `ha-veolia-compteur` next to this one, then read
`../ha-veolia-compteur/.claude/skills/run-ha-veolia-compteur/SKILL.md`: every command and trap is there.

The short version, from the root of this repository:

```bash
S=../ha-veolia-compteur/.claude/skills/run-ha-veolia-compteur
$S/demo.sh start
P=/tmp/ha-veolia-demo/venv/bin/python
$P $S/driver.py goto:semaine text shot:/tmp/semaine.png
$P $S/driver.py --mobile goto:maison 'click:[data-period="1"]' box full:/tmp/maison.png
$S/demo.sh stop
```

Edits to `dist/ha-veolia-compteur-card.js` show on the next driver run, without a restart.

`tests/browser.py` draws the card alone in a simulated page. It is faster, but it misses what depends on
Home Assistant: themes, neighbouring cards, scrolling, and the integration's real entities. Check a visual change in both.
