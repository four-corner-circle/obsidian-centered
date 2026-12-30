# For anyone changing this plugin, and their assistant

- Keep it small, and keep these pages short.
- The list is in `plugins.json`. The README shows the same one. The plugins on
  it are the ones 4C² Centered's own Obsidian skill knows how to work with.
- A plugin is `required` only when Centered cannot be used in Obsidian without
  it. That section shows by itself once something is in it.
- What to set in another plugin is kept to the few things that matter, in the
  words that plugin uses. Everything else is in its own pages: link to them.
- Say nothing about AI outside this page: not in the README, the site, the
  settings page, the comments in the code or the notes of a release.
- Nothing nags. The person may know better than we do.
- It sends nothing anywhere, installs nothing, and does not read notes.
- Nobody's own records belong here. Try it only on a made-up vault.
- `npm run build` and `npm run lint` have to pass. `main.js` is never committed.
- A change reaches `main` by pull request, as a merge commit, once the three
  builds pass. `.github/rulesets/protect-main.json` holds the rules. GitHub
  does not read it by itself: a maintainer imports it once, in the settings.
- The workflows pin each action to an exact commit. `.github/dependabot.yml`
  has Dependabot open one pull request a month when any has a newer version.
- The page at obsidian-centered.fourcornercircle.com is `docs/index.md`, for
  the people who use the plugin. The README has the rest. The page is built by
  `.github/workflows/pages.yml` with the script that builds Centered's own
  site. Its look is Centered's, and changes there.
- A release's tag is exactly the version in `manifest.json`, with no "v". Its
  name and its notes say it with the "v": v0.1.0. Make it in GitHub's form
  with a new tag, or push the tag alone:
  `.github/workflows/release.yml` builds the plugin and puts `main.js` and
  `manifest.json` on the release, and stops at a tag that is not the version.
- No tag is moved or deleted, except by an owner of the organization:
  `.github/rulesets/protect-tags.json` holds that rule, imported the same way.
- Obsidian's [developer policies](https://docs.obsidian.md/Developer+policies)
  apply. The `id` in `manifest.json` never changes once it is released.
