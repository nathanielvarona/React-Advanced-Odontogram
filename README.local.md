# Using this fork locally

This fork can be built and consumed directly from disk while developing the
dental clinic app. The published GitHub branch remains the source of truth for
normal installs, CI, and Docker; `bun link` is only for local development.

The package entry points are built files:

```json
"main": "./dist/odontogram.js",
"module": "./dist/odontogram.js",
"types": "./dist/index.d.ts",
"exports": {
  "./style.css": "./dist/style.css"
}
```

So `dist/` must be built before the app can load the fork.

## Shortcut commands

From the dental clinic project root, the base `justfile` wraps the common steps:

```bash
just fork-build    # install deps if needed, build dist, verify artifacts
just fork-link     # build, register with Bun, link into frontend, clear Vite cache
just fork-unlink   # restore the GitHub package from package.json + bun.lock
```

## 1. Build the fork

From this fork directory:

```bash
npm ci
npm run build:lib
```

Confirm the required files exist:

```bash
ls dist/odontogram.js dist/style.css dist/index.d.ts
```

Rebuild `dist` whenever `src/` or the package CSS changes. `dist` is committed
so GitHub installs and container builds work without running the build here.

## 2. Link it into the app (recommended)

`bun link` uses the local checkout without changing the app's `package.json` or
`bun.lock`.

Register this package once:

```bash
cd /absolute/path/to/React-Advanced-Odontogram
bun link
```

Then link it from the app's frontend directory:

```bash
cd /absolute/path/to/dentalclinic/frontend
bun link react-advanced-odontogram
```

Restart Vite and clear its dependency cache so it picks up the linked package:

```bash
rm -rf node_modules/.vite
bun run dev
```

Verify the app is using the linked copy:

```bash
readlink -f node_modules/react-advanced-odontogram
```

The output should be the absolute path to this fork.

### After changing the fork

```bash
cd /absolute/path/to/React-Advanced-Odontogram
npm run build:lib
```

Restart Vite, or at least reload the page. If Vite still serves the previous
build, clear `node_modules/.vite` again and restart.

## 3. Remove the link

From the app frontend:

```bash
rm -rf node_modules/react-advanced-odontogram
bun install --frozen-lockfile
```

This restores the GitHub dependency recorded in `package.json` and `bun.lock`.

## Direct disk install (fallback)

If you do not want to use `bun link`, you can temporarily install by filesystem
path:

```bash
cd /absolute/path/to/dentalclinic/frontend
bun add file:/absolute/path/to/React-Advanced-Odontogram
```

This **changes** `package.json` and `bun.lock` to a `file:` dependency. Use it
only for local experiments. Before committing or building containers, restore
the GitHub package:

```bash
bun add github:nathanielvarona/React-Advanced-Odontogram#clinic
```

Do not commit a `file:` dependency that points to a machine-local path. Container
builds do not have access to that path.

## What not to do

- Do not symlink this fork into the app's `vendor/` directory. It is not portable
  across clones and does not work inside a Docker build context.
- Do not add this fork as a Git submodule just to consume it. The app only needs
  the package; GitHub or `bun link` is simpler.
- Do not commit `node_modules` or a local absolute path.
- Do not push a source change without rebuilding and committing `dist` when the
  change is meant to be consumed through GitHub.

## Normal install

Without a local link, the app installs:

```json
"github:nathanielvarona/React-Advanced-Odontogram#clinic"
```

`bun.lock` pins the resolved commit. To refresh after pushing a new `clinic`
commit:

```bash
cd /absolute/path/to/dentalclinic/frontend
bun install
```
