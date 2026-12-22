[Centered](https://centered.fourcornercircle.com) keeps track of a person's life in plain text files, in a private copy of their own. Obsidian opens the same kind of files, so someone who likes to write in Obsidian can use the two together.

Writing and publishing from Obsidian takes more than one plugin, and finding out which ones is work. This plugin says which others go with Centered, shows which of them are missing, and opens the page where each can be installed.

It is not in the community plugins yet.

## Plugins we recommend

Here are the plugins that we recommend to enhance this one. None of them is required, and you may know a better one. To see which ones you have, open **Settings → Centered**.

### [Git](https://community.obsidian.md/plugins/obsidian-git)

Saves what you write, and keeps it in step with your private repository.

In its settings, change two things and leave the rest as it is:

- **Auto commit-and-sync interval (minutes)**: `10`
- **Pull on startup**: on

Signing in to the place your repository is kept is on [its own page](https://publish.obsidian.md/git-doc/Authentication).

Use it on a computer only. Its makers advise against it on a phone. There, write through Centered itself, and it is in your vault the next time the two are brought in step.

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

© 2026 Four-Corner Circle. The code is under the [Mozilla Public License 2.0](LICENSE), and this page under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
