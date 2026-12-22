# Centered for Obsidian

[Centered](https://github.com/four-corner-circle/centered) keeps track of a
person's life in plain text files, in a private copy of their own, with the
help of an AI assistant. Obsidian opens the same kind of files, so someone who
likes to write in Obsidian can use the two together.

Writing and publishing from Obsidian takes more than one plugin, and finding
out which ones is work. This plugin says which others go with Centered, shows
which of them are missing, and opens the page where each can be installed.

**It is not ready yet.** It builds and it loads, and so far it does nothing. It
is not in Obsidian's community plugins.

## What it does not do

- **It installs nothing.** Obsidian does not let one plugin install another,
  and which ones to use is yours to choose.
- **It sends nothing anywhere.** It uses no network, needs no account, and
  counts nothing.
- **It does not read your notes.** It looks only at which plugins are in the
  vault, and which of those are turned on.

You do not need this plugin to use Centered, and you do not need Obsidian
either.

## Building it

With [Node.js](https://nodejs.org) 20 or later:

```bash
npm ci
npm run build
npm run lint
```

To try it, copy `main.js` and `manifest.json` into
`.obsidian/plugins/centered/` in a vault made for testing, and turn it on under
**Settings → Community plugins**. Test only with made-up notes, never with
anyone's real records.

## Where it comes from

It is made by Four-Corner Circle, not by Obsidian. It began as a copy of
Obsidian's [sample plugin](https://github.com/obsidianmd/obsidian-sample-plugin).

---

© 2026 Four-Corner Circle. The code is licensed under the
[Mozilla Public License 2.0](LICENSE). This page is licensed under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); no
commercial use without permission.
