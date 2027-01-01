# Contributing

Thank you for helping with this plugin. It is small on purpose, so a small change is the easiest one to take in.

## A fault or an idea

Open an [issue](https://github.com/four-corner-circle/obsidian-centered/issues). Say what you did, what happened and what you expected, with your version of Obsidian and the kind of device. An issue is public, so leave out anything private, such as what your notes say.

A plugin you would like to see on the list is an idea too. Say what it is for, and why it goes well with 4C² Centered.

## A question

Ask in [Discussions](https://github.com/four-corner-circle/obsidian-centered/discussions). It is also the place to talk an idea over first: when the idea is ready, open an issue for it. Discussions is public too, so leave out anything private.

## A change

```bash
npm ci
npm run build
npm run lint
```

Both have to pass, and `main.js` is never committed. To try the plugin, keep it in a folder named `centered` inside the `.obsidian/plugins` of a made-up vault, not one that holds your own notes.

Then open a pull request that does one thing, and say in a line or two what it changes. [`AGENTS.md`](AGENTS.md) has the few rules the plugin keeps to.

## The terms

What you offer here falls under 4C² Centered's [contributor agreement](https://centered.fourcornercircle.com/docs/contributor-agreement.html): it is your own work, or work you have the right to send, it is given freely, and 4C² may license it commercially as well as openly. We ask you in a comment whether you agree, before anything of yours is merged. An issue or a comment is not under it.

## How we treat each other

Everyone who takes part follows 4C²'s [code of conduct](https://github.com/four-corner-circle/.github/blob/main/CODE_OF_CONDUCT.md).

## A security fault

Please do not report one in an issue. [`SECURITY.md`](SECURITY.md) says how to report it privately.
