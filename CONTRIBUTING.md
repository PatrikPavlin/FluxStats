# Contributing

Issues and pull requests are welcome. For a new card or a large change, open an issue first.

## Preview a card locally

Install [Bun](https://bun.sh), then run these commands from the checkout:

```sh
bun install
bun run preview
```

Open `preview/index.html` in your browser. The gallery uses bundled sample data: you don't need
a GitHub token, a `.env` file, or a running server.

For example, change the `forest` theme's `accent` in `src/themes/index.ts` from `#4fae86` to
`#00bb77`. Run `bun run preview` again and refresh the gallery. Under **forest**, the stats
card icons should now use the new color. The generated HTML and SVGs in `preview/` are ignored
by Git; commit the source edit, not the preview.

## Run the server with live GitHub data

Only set up credentials if you want the server to query GitHub instead of using the preview fixtures:

```sh
install -m 600 .env.example .env   # add a GITHUB_TOKEN
bun install
bun run dev
```

## Before opening a pull request

```sh
bun run format
bun run typecheck
bun test
```

- Branch from `develop` and target it.
- Use [Conventional Commits](https://www.conventionalcommits.org), e.g. `feat(cards): add releases card`.
- Import with the `@/` and `@tests/` aliases, not relative paths.
- Escape any external text with `esc()` before putting it in an SVG.
- Never show private repository names, even if the token can read them.
- Add tests for new behavior. Tests must not call the network.

## Releases

Open contributor PRs against `develop`. GitHub Actions runs the checks on PRs.
The hosted project builds a preview from `develop` and publishes `main` to production.
Maintainers update the version and changelog on `develop`, merge a checked release PR into
`main`, and tag the resulting production commit.
