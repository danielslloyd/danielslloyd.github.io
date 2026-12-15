# danielslloyd.github.io

The games list moved to **[lloyd.studio/apps](https://lloyd.studio/apps)**. This repo's page now
just redirects there.

Each game still lives in its own repo with GitHub Pages turned on, at
`danielslloyd.github.io/<Repo>/`. lloydio serves those sites at `lloyd.studio/apps/<slug>/`
through a Cloudflare Pages Function, so visitors never see the github.io address.

The list itself, the slug → repo map and which apps show only on drafts.lloyd.studio all live
in lloydio's `src/data/apps.js`.

## Add a game

1. Make sure the game's repo is public and its start page works when opened from a subfolder
   (relative paths, no leading `/`).
2. Turn on Pages for it: add a `call :branch <Repo> <branch>` line to `setup/enable-pages.bat`
   and re-run it, or use the repo's Settings → Pages.
3. In lloydio's `src/data/apps.js`, add the slug to `REPOS` and an entry to `APPS`, then push.

## Notes

- Each site is served from whatever branch `enable-pages.bat` names. Several of those are
  `claude/...` branches; merging them into `master` and re-running the script would be tidier.
- What's live is what's pushed. Uncommitted local changes don't show up.
- This repo has no custom domain. If it gets one again, github.io addresses redirect to it;
  lloydio's proxy follows that, but it's simpler without.
