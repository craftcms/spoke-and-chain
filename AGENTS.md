# Agent guidance

## Front-end build

`npm run build` writes `web/assets/dist/`, which is committed because the demo infrastructure serves it as-is. Commit a rebuild separately from other work, in its own commit with a message like “Rebuild”.

## Seed

`seed.sql` (Git LFS) is the database the demo installs from, with Craft's `cache` and `phpsessions` tables, which `config/app.php` and `config/app.web.php` use because the demo infrastructure can't rely on files. To change it, restore it, make the change, and run `php craft demos/seed/export`, which removes demo data, revisions, trashed elements and pending jobs before writing `seed.sql`. The seed has no orders, customers, or reviews, because `demos/seed` adds them. Don't create the local admin or run the tests first, or they end up in the dump.

## Tests

The Cypress specs in `cypress/e2e/` run against a seeded site. Run them in Chrome for Testing:

```sh
CYPRESS_BASE_URL=<site URL> npx cypress run --browser chrome-for-testing
```

- The specs in `cypress/e2e/front/a11y/` audit pages with Lighthouse, which needs Chrome. Other browsers skip them.
- Checkout and cart specs add orders and carts to the database. Restore `seed.sql` for a clean run.
- `cypress.config.js` signs in as `admin@example.com` / `password`. Override with `CYPRESS_CP_LOGIN` and `CYPRESS_CP_PASSWORD`.

## Amp orbs

`.agents/setup` reads tool versions from `.ddev/config.yaml` (`php_version`, `database.version`, `composer_version`, and `nodejs_version`). Update versions there rather than in the setup script, and keep `.nvmrc` on the same Node.js major version.

- `amp orb services ensure` starts MySQL and serves the site with `php craft serve` (see `.amp/services.yaml`). The site URL is the `web` portal; read it from `.amp/portals/web.json` to set `CYPRESS_BASE_URL`.
- Setup restores `seed.sql` (stored with Git LFS) the first time, and creates a local control panel admin, `admin@example.com` / `password`, because the seeded admin's password isn't public.
- Connect to MySQL with `mysql --defaults-file=$HOME/.local/share/spoke-and-chain/my.cnf db`.
