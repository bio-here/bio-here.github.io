# Bio-Here

VitePress site for https://bio-here.github.io/. Run commands from the repository root with Node.js 22 and Bun. On a fresh checkout, run `bun install --frozen-lockfile`.

## Local development

```sh
bun run docs:dev
```

## Preview a production build

Use a fresh output directory, not the tracked `docs/.vitepress/dist`. Serve that same directory with Python 3:

```sh
bun run docs:build --outDir .site-preview
python -m http.server 4173 --bind 127.0.0.1 --directory .site-preview
```

Open http://127.0.0.1:4173/. Do not commit `.site-preview`. `bun run docs:preview` reads the default dist instead.

## Publishing

Every push to `main` publishes publicly after a successful build. To redeploy manually, run **Deploy VitePress site to Pages** on `main` in GitHub Actions. Pushes to `dev`, pull requests targeting `main` and manual runs on other refs only build. They never upload or deploy the site.
