# Play

The landing page for my games and learning toys, served at **play.lloyd.studio**.

Each game stays in its own repo with GitHub Pages turned on. Because this repo is the
`danielslloyd.github.io` user site with a custom domain, every project site shows up under the
same domain automatically: the `Wormhole` repo is served at `play.lloyd.studio/Wormhole/`.
This page is just the list of links.

## Add a game

1. Make sure the game's repo is public and its start page works when opened from a subfolder
   (relative paths, no leading `/`).
2. Turn on Pages for it: add a `call :branch <Repo> <branch>` line to `setup/enable-pages.bat`
   and re-run it, or use the repo's Settings → Pages.
3. Add an entry to `games.js` and push.

## One-time setup

1. **Push the repos that aren't on GitHub yet**
   ```
   cd danielslloyd.github.io
   git add -A && git commit -m "Hub page"
   gh repo create danielslloyd/danielslloyd.github.io --public --source . --push

   cd ..\SpaceFlier
   git add -A && git commit -m "Space Flier"
   gh repo create danielslloyd/SpaceFlier --public --source . --push
   ```
2. **Push the two repos with local-only commits**: Natac (5 commits on `master`) and
   Chesscrawler (2 on `merged-xp-hp-dungeon`).
3. **Natac only:** commit an empty `.nojekyll` file. Natac loads d3 from its committed
   `node_modules`, which GitHub's default Jekyll build drops.
4. **DNS:** in Cloudflare, add a `CNAME` record `play` → `danielslloyd.github.io` with the proxy
   **off** (grey cloud), so GitHub can issue the HTTPS certificate.
5. **Run `setup\enable-pages.bat`.** It turns on Pages for every repo on the list, starts the
   ArgentLionRampant build, and sets the custom domain.
6. Once the certificate is issued (minutes to an hour), tick **Enforce HTTPS** under this repo's
   Settings → Pages. Optionally verify `lloyd.studio` under your GitHub account's Pages settings
   so nobody else can claim a subdomain of it.

## Notes

- Each site is served from whatever branch `enable-pages.bat` names, which is the branch
  currently checked out on this computer. Several of those are `claude/...` branches; merging
  them into `master` and re-running the script would be tidier.
- What's live is what's pushed. Uncommitted local changes don't show up.
- Numberquizzer lives on Netlify; put its address in its `url` field in `games.js`.
