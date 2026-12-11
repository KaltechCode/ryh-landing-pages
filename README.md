# Reclaim Your Health websites

Three static Astro landings. Each one is its own host. The browser talks only to the Kong
gateway in the API repo (`Kaltech/project/reclaim`). Service ports stay private.

Tooling follows the API: pnpm workspaces, Turborepo, Husky, commitlint, and GitHub Actions.

| Site         | Package             | Local                 | Deployed origin variable  | What it is                                              |
| ------------ | ------------------- | --------------------- | ------------------------- | ------------------------------------------------------- |
| Coaching     | `@ryh/coaching`     | http://localhost:3000 | `PUBLIC_COACHING_URL`     | The 12-week Metabolic Reset. This origin is `APP_URL`.  |
| Consultation | `@ryh/consultation` | http://localhost:3010 | `PUBLIC_CONSULTATION_URL` | The 30-minute Fit Consultation with a licensed MD.      |
| Media        | `@ryh/media`        | http://localhost:3011 | `PUBLIC_MEDIA_URL`        | Plain-English video, channels, and the $97 Masterclass. |

Identity emails open on the coaching host:

- `{APP_URL}/auth/sign-in-link?token=…`
- `{APP_URL}/auth/reset-password?token=…`

Add every origin you serve to the API `CORS_ORIGINS`. Local gateway is
`http://localhost:8000`. Staging gateway is `https://ryh-gateway.onrender.com`.

## Layout

```text
apps/coaching|consultation|media   one Astro app, Dockerfile, and origin each
packages/content                   copy that more than one page shows, and the CTA routes
packages/ui                        reusable components, split into ui, layout, and sections
packages/styles                    Tailwind theme, breakpoints, and component classes
packages/sites                     host map, link builder, and the repo and build tests
packages/api                       gateway URL check and RFC 9457 problem details
infra                              nginx config and compose for the three images
```

Shared packages are TypeScript and Astro source. Vite bundles them. They do not emit `dist/`.

### Pages, content, and components are separate

| Layer      | Where                             | Rule                                                            |
| ---------- | --------------------------------- | --------------------------------------------------------------- |
| Page       | `apps/<site>/src/pages`           | Builds a linker, asks content for data, lays sections in order. |
| Content    | `apps/<site>/src/content/home.ts` | Plain data. No markup and no hardcoded origins.                 |
| Shared     | `packages/content`                | Footer, pricing, stories, and `createRoutes`. One edit, 3 pages |
| Components | `packages/ui/src`                 | Props in, markup out. Never imports content.                    |

Content is a factory, `createHome(link)`. The page passes `createLinker(siteId, PUBLIC_SITE_URL)`.
A same-site link stays relative. A sibling link uses `localhost:<port>` on a local build. No
deployed origin is written in the code. Set the origin of each landing at build time, for
production, staging or test alike, and every sibling link follows:

```text
PUBLIC_COACHING_URL=https://www.example.com
PUBLIC_CONSULTATION_URL=https://consult.example.com
PUBLIC_MEDIA_URL=https://media.example.com
```

Set all three on all three builds, next to that build's own `PUBLIC_SITE_URL`. A deployed build
that is missing one stops with a message naming the variable, and a value that is not a URL
stops the build too. Logic: `packages/sites`.

Headlines use two accent marks, parsed by `@ryh/ui/lib/rich`: `*serif italic*` and `{bold orange}`.

To change where a call to action goes, edit `packages/content/src/routes.ts`. The enroll, book,
and masterclass destinations point at on-page pricing blocks until a checkout exists.

### Responsive rules

Write mobile styles first, then add upward. The theme in `packages/styles/global.css` adds:

| Variant             | Applies                                                      |
| ------------------- | ------------------------------------------------------------ |
| `400:`              | 400px and up, for large phones                               |
| `sm:` to `xl:`      | Tailwind defaults                                            |
| `4k:` / `5k:`       | 137rem and 156rem. The root font size also rises to 125/150% |
| `ipad-landscape:`   | 1024 to 1376px wide, landscape                               |
| `mobile-landscape:` | 600 to 992px wide, landscape. Used to trim section padding   |

## Everyday commands

| Command                                      | What it does                         |
| -------------------------------------------- | ------------------------------------ |
| `pnpm --filter @ryh/coaching dev`            | Coaching site on port 3000           |
| `pnpm --filter @ryh/consultation dev`        | Consultation site on port 3010       |
| `pnpm --filter @ryh/media dev`               | Media site on port 3011              |
| `pnpm build` / `lint` / `typecheck` / `test` | Run across every package (Turborepo) |
| `pnpm format` / `format:check`               | Prettier                             |
| `pnpm sites:up` / `sites:down`               | Build and serve the three images     |

`pnpm dev` starts all three. Ports are strict so a site cannot slide onto an API port.

Build one image from the repo root. Pass the public URLs when the image is for a real host
(Astro inlines them at build time):

```powershell
docker build -f apps/coaching/Dockerfile -t ryh-coaching `
  --build-arg PUBLIC_SITE_URL=https://www.example.com `
  --build-arg PUBLIC_COACHING_URL=https://www.example.com `
  --build-arg PUBLIC_CONSULTATION_URL=https://consult.example.com `
  --build-arg PUBLIC_MEDIA_URL=https://media.example.com `
  --build-arg PUBLIC_API_URL=https://ryh-gateway.onrender.com .
```

The same shape builds `apps/consultation/Dockerfile` and `apps/media/Dockerfile`. The runtime
image is nginx on port 8080, running as the image's unprivileged user. Compose maps that to
3000, 3010, and 3011. nginx serves `/contact` from `contact.html` via `try_files`.

On Vercel each app ships a `vercel.json` with `cleanUrls: true`, so `/contact` maps to
`contact.html` the same way. Set the project Root Directory to `apps/coaching` (or
`consultation` / `media`) so that file is picked up.

## Conventions

- **Branches:** `feat/<thing>`, `fix/<thing>`, `chore/<thing>`, `docs/<thing>`.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org) with a required
  scope. `commit-msg` runs commitlint. `pre-commit` runs Prettier on staged files.
  Each body line stays under 100 characters.

```text
feat(coaching): add the thirteen-module curriculum
feat(consultation): compare typical care with the Reclaim visit
feat(media): filter episodes by topic
feat(ui): add a responsive comparison table
chore(ci): build each site image on pull requests
```

Scopes: `coaching`, `consultation`, `media`, `content`, `ui`, `styles`, `sites`, `api`,
`infra`, `ci`, `docs`, `deps`, `repo`.

- **API calls:** `assertGatewayUrl` rejects ports 3001–3006. The UI branches on problem
  `code`, never on message text.
- **Tests:** Vitest. They lock the host map, the link builder, the content shapes, the
  Dockerfiles, and the pipeline. After `pnpm build`, they also check the built HTML: one `h1`,
  alt text on images, working in-page anchors, and no link to an API port. Without a build
  those checks are skipped. The API's Jest suite stays in the API repo.
