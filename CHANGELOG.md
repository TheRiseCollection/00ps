# Changelog

One heading per published version, newest first. The gate refuses a version with no entry here.

## 0.2.0 (12-28-2026)
- Fixed (security): text after a `;`, and `&`, `|` or `$` inside an argument, is no longer run by a shell.
- Fixed: arguments with spaces, such as file names, reach the command as one word.
- Fixed: `--version` prints the package version (it always said 0.1.0).
- Fixed: a command ended by a signal exits with 128 plus the signal's number. It could exit 0, so `00ps NPM test && deploy` went on.
- Fixed: the help and the README no longer offer `00ps CD`, which cannot move your shell, or `00ps GIT STATUS`, which git refuses.
- Changed: the command and its arguments must be separate words. `00ps "LS -la"` in one pair of quotes used to run and now does not.

## 0.1.4
- `repository` in package.json points to the public source, github.com/TheRiseCollection/00ps, so npm links to it.

## 0.1.3
- README in the same format as the other RISE packages: banner (loaded from jsDelivr, so `assets/social-preview.png` now ships in the package), one install block, no badge row. Shorter package description. `files` lists what is published.

## 0.1.2
- npm page: homepage is the package's therisecollection.co page (or its npm page), issues go to contact@therisecollection.co, and the repository link is gone: the source now lives in a private repo.
- `files` in package.json: the tarball holds the code and README only, no repo tooling such as .rise-gate.

## 0.1.1
- Current npm release. The repo now matches npm (it was still at 0.1.0); the published files were identical apart from the version.
- Earlier versions: see the git history.
