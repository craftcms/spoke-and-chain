# Agent guidance

## Front-end build

`npm run build` writes `web/assets/dist/`, which is committed because the demo infrastructure serves it as-is. Commit a rebuild separately from other work, in its own commit with a message like “Rebuild”.

## Image transforms

The image transforms Craft generates in `web/assets/volumes/` (`_<width>x<height>_…` folders) are committed, so hosted demos show images on the first visit. `.gitignore` ignores transforms, so after adding an image or changing a transform, render the pages that use it and add the new transform files with `git add -f`.

## Seed

`seed.sql` is the database the demo installs from, with Craft's `cache` and `phpsessions` tables, which `config/app.php` and `config/app.web.php` use because the demo infrastructure can't rely on files. To change it, restore it, make the change, and run `php craft demos/seed/export`, which runs `demos/seed` for a fresh set of orders, customers and reviews, and removes revisions, trashed elements and pending jobs before writing `seed.sql`. Don't create the local admin or run the tests first, or they end up in the dump.

## Tests

The Cypress specs in `cypress/e2e/` run against a seeded site. Run them in Chrome for Testing:

```sh
CYPRESS_BASE_URL=<site URL> npx cypress run --browser chrome-for-testing
```

- The specs in `cypress/e2e/front/a11y/` audit pages with Lighthouse, which needs Chrome. Other browsers skip them.
- Checkout and cart specs add orders and carts to the database. Restore `seed.sql` for a clean run.
- `cypress.config.js` signs in as `admin@example.com` / `password`. Override with `CYPRESS_CP_LOGIN` and `CYPRESS_CP_PASSWORD`.
