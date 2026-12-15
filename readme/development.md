# Development

## Setup

```bash
npm install
```

Husky installs the git hooks automatically (`prepare` script).

## Environment variables

The docs site needs variables for the GitHub, Cloudflare Turnstile and Cloudinary integrations. Copy the example and fill in your values:

```bash
cp docs/.env.example docs/.env
```

## Development servers

```bash
npm run docs        # Documentation site (localhost:3000)
npm run ds          # Design system dev server
npm run utils       # Utils dev server
```

## Tests

```bash
npm run test:docs
npm run test:ds
npm run test:utils
npm run coverage:ds        # with coverage
npm run coverage:utils
```

## Type checking

```bash
npm run typecheck:ds
npm run typecheck:utils
npm run typecheck:docs
npm run typecheck:all
```

## Lint and format

```bash
npm run lint:all           # ESLint for ds and docs
npm run format:check       # Prettier check
npm run format             # Prettier write
```

## Preflight

`npm run preflight` runs what a pull request must pass: type checks for every workspace, the three test suites and `check:pack`.

```bash
npm run preflight
```

`ci.yml` runs the same command on every pull request. The release workflow does not repeat it, because a release is only cut from a branch that already went through a pull request.

## Package contents

`npm run check:pack` runs `npm pack --dry-run` on both packages. It fails if a file consumers need is missing from the tarball, or if a dev-only file leaks into it.

```bash
npm run check:pack            # both packages
npm run check:pack -- ds      # one package
```

## Component thumbnails

Every component in `docs/data/portfolio/components.ts` needs a thumbnail named after its kebab-case title.

```bash
npm run check:thumbnails
```
