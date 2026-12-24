---
name: dependencies
description: Checks packages before they are installed and catches invented or look-alike names. Use for every npm, pip, yarn or other install request, above all when an AI suggested the name, and for upgrades, lockfiles and audit warnings.
---

# Dependencies

A dependency is code you ship but didn't read. Coding models also invent package names, and attackers register the names they invent, so check that a package is the one you mean before it's installed. Install scripts run at once.

## Adding one

1. **Is it needed?** Check the platform, the framework and what's already installed. A few lines of your own can be cheaper than a package.
2. **Is it real?** Run the checker on the manifest, or on names you're about to add:

   ```sh
   node "${CLAUDE_SKILL_DIR}/scripts/check-packages.mjs" package.json
   node "${CLAUDE_SKILL_DIR}/scripts/check-packages.mjs" --npm left-pad some-new-name
   ```

   It asks the public npm and PyPI registries whether each name exists, how old it is and whether its name is one typo away from a well-known package. It sends only the names. Use `--dry-run` to see which. For private packages, use `--skip name1,name2`; scopes that `.npmrc` points at another registry are skipped already.
3. **Is it healthy?** Last release, open security issues, licence, who maintains it, how much it brings along.
4. **Install with the project's own package manager,** commit the lockfile, and read the lockfile diff for surprises.

A flagged name isn't proof of an attack. Open its page, compare the repository link with the project's official site, and ask the person if you still can't tell.

## Upgrading

1. Read the release notes between the two versions, looking for "breaking", "removed" and "default".
2. Go one major version at a time. Keep large upgrades apart from each other and from feature work.
3. Search the repo for each changed API.
4. Run the full checks, then the feature that uses the package.
5. Fix the cause of a peer conflict. Forcing the install only moves the failure to run time.

## Security warnings

For each: is the faulty code reachable from here, and with input an outsider controls? Fix reachable ones first. Record the ones you put off, with the reason and a date.

## Done when

Every new name has been checked, the lockfile matches the manifest, the checks pass, and you can say why each new package is there.
