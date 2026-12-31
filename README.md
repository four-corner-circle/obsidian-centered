[4C² Centered for Obsidian](https://obsidian-centered.fourcornercircle.com) keeps track of a person's life in plain text files, in a private Obsidian vault.

Writing and publishing from Obsidian takes more than one plugin, and finding out which ones is work. This plugin says which others go with 4C² Centered, shows which of them are missing, and opens the page where each can be installed.

It is not in the community plugins yet. Until it is, you can add it by hand. It needs Obsidian 1.13.0 or later. Take `main.js` and `manifest.json` from the newest [release](https://github.com/four-corner-circle/obsidian-centered/releases) and put them in a folder named `centered` inside your vault's `.obsidian/plugins`. Then turn the plugin on in **Settings → Community plugins**.

[The timeline](https://github.com/orgs/four-corner-circle/projects/1) shows where this plugin and 4C² Centered are going: only the big things, each under Open, Started or Done. It is a plan, which can change, and not a promise.

## What you need

Git is what keeps your writing in step with your private repository. What to install for it depends on the device.

### Computer

Install [git](https://git-scm.com) in whatever way you like. It goes on the computer itself, and is not an Obsidian plugin.

Turn on Obsidian's command line interface too, in **Settings → General → Command line interface**. 4C² Centered needs it for what it does in the app itself: opening a page on your screen, searching, and moving a page so that its links hold. Writing works without it. It needs version 1.12.7 or later of Obsidian's installer, and [Obsidian's own help](https://help.obsidian.md/cli) says more.

### iOS

On an iPhone or iPad, use either of these:

- [GitSync](https://github.com/ViscousPot/GitSync), free for one repository.
- [Working Copy](https://workingcopy.app), free to download. Sending your changes back needs a paid unlock. [Obsidian's own help](https://help.obsidian.md/sync-notes) says how to set it up.

Keep the vault on the device itself, not in iCloud. A folder that a service keeps in step can break a repository.

### Android

- [GitSync](https://github.com/ViscousPot/GitSync), free for one repository.

## Plugins we recommend

There are none on the list yet. Each one we add will be here, and in **Settings → Centered**, which shows the ones you have.

## What it does not do

- It installs nothing. Which plugins to use is yours to choose.
- It sends nothing anywhere, and needs no account.
- It does not read your notes.

## Developers

```bash
npm ci
npm run dev      # build again with every change
npm run build    # build for release
npm run lint     # check against Obsidian's rules for plugins
```

To try it in a vault, keep it in a folder named `centered`, after the plugin's id, inside the vault's `.obsidian/plugins`. Obsidian expects the folder's name to match the id.

© 2026 4C². The code is under the [Mozilla Public License 2.0](LICENSE), and this page under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
