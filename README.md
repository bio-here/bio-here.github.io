# Bio-Here documentation site

This repository publishes the [English](https://bio-here.github.io/) and [Chinese](https://bio-here.github.io/zh/) guides. Edit the Markdown in `docs/` and `docs/zh/`. Theme sources live in `docs/.vitepress/theme/` and static assets in `docs/public/`.

## Run locally

Use Node.js 22 and the Bun version in `package.json`. Run these commands from the repository root, including after a dependency update:

```sh
bun install --frozen-lockfile
bun run docs:dev
```

Bun is the sole package manager. Commit `bun.lock` with dependency changes. Do not use npm to generate a second lockfile. Keep `node_modules`, `.vitepress` caches and generated `dist` directories out of Git.

## Check a production build

Build into a separate directory so a previous checkout's `docs/.vitepress/dist` cannot supply a stale preview. Serve the same directory with Python 3:

```sh
bun run docs:build --outDir .site-preview
python -m http.server 4173 --bind 127.0.0.1 --directory .site-preview
```

Open [English docs](http://127.0.0.1:4173/document.html) and [中文文档](http://127.0.0.1:4173/zh/document.html). Check both languages after changing a guide, including the links to releases and the Rust API. `bun run docs:preview` serves VitePress's default output, not `.site-preview`.

## Review and publish

Open ordinary pull requests against `dev`. Pushes to `dev` and pull requests to `dev` or `main` only build. A push to `main` or a manual run of **Deploy VitePress site to Pages** on `main` publishes the new site after a successful build.

Dependabot proposes Bun and Actions version updates. Review `bun.lock` and run a frozen build. GitHub does not provide [Dependabot security updates for Bun](https://docs.github.com/en/code-security/dependabot/ecosystems-supported-by-dependabot/supported-ecosystems-and-repositories). Check upstream maintenance releases separately. The number of alerts for a retired npm lockfile does not measure the safety of the deployed build.
