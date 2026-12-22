# For anyone changing this plugin, and their assistant

This is an Obsidian community plugin, written in TypeScript and built into one
file, `main.js`. It goes with
[Centered](https://github.com/four-corner-circle/centered). Nobody's own
records belong here, and nothing private: every example is made up.

## Working on it

```bash
npm ci
npm run dev      # builds again with every change
npm run build    # what a release is built from
npm run lint     # Obsidian's own rules for plugins
```

`main.js` and `node_modules/` are never committed. A release is made by pushing
a tag that is exactly the version in `manifest.json`, with no `v`: a workflow
builds it and drafts the release.

## What it holds to

- Obsidian's [developer policies](https://docs.obsidian.md/Developer+policies)
  and [plugin guidelines](https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines).
- **It sends nothing anywhere**, and counts nothing. A change that would use
  the network is a decision for the people who look after Centered, and the
  README has to say so.
- **It installs and updates nothing**, itself included.
- **It reads no more than it needs.** To see which plugins are there, it does
  not need to open a note.
- **It never nags.** What is missing is said when someone looks, not each time
  Obsidian opens.
- **The `id` in `manifest.json` never changes** once it has been released.
- Plain words, in sentence case. Say "the person", not "the user".
- `src/main.ts` only starts and stops things. Each other part has a file of
  its own.
