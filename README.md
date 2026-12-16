<h1 align="center">Spoke & Chain Craft Commerce Demo</h1>

![Spoke & Chain homepage](https://github.com/craftcms/spoke-and-chain/raw/stable/web/assets/volumes/images/Logos/logo.png)

## Overview

Spoke & Chain is a fictitious bicycle shop custom-built to demonstrate [Craft CMS](https://craftcms.com) and [Craft Commerce](https://craftcms.com/commerce). This repository houses the source code for our demo, which you can spin up for yourself by visiting [craftcms.com/demo](https://craftcms.com/demo?kind=spokeandchain).

We’ve also included instructions below for setting up the demo in a local development environment with [DDEV](https://ddev.com/).

Spoke & Chain shows core Craft CMS features and a fully-configured Craft Commerce store:

- Articles and pages with custom layouts and flexible content.
- Front-end global search for products and articles.
- Categorized products with variants, categories, filtering, and sorting.
- Customer membership area with subscription-based services, order tracking and returns, and account management.
- Full, customized checkout process with coupon codes.
- Configured for healthy SEO and built targeting WCAG AA compliance.

### Development Technologies

- [Craft CMS 5](https://craftcms.com/docs/5.x/)
- [Craft Commerce 5](https://craftcms.com/docs/commerce/5.x/)
- MySQL 8.4
- PHP 8.5, built on the [Yii 2 framework](https://www.yiiframework.com/)
- Native Twig templates with reactive [Sprig](https://plugins.craftcms.com/sprig) components
- [Node.js](https://nodejs.org/en/) 24 and [npm](https://www.npmjs.com/), managing and building front end resources

### Front End Dependencies

- [webpack](https://webpack.js.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Alpine.js](https://alpinejs.dev)
- [Cypress](https://www.cypress.io)

## Local Development

### Environment

If you’d like to get Spoke & Chain running in a local environment, we recommend using [DDEV](https://ddev.com):

1. Clone the Spoke & Chain repository to your system.
   ```sh
   git clone git@github.com:craftcms/spoke-and-chain.git && cd spoke-and-chain
   ```
2. Start the DDEV project, which `.ddev/config.yaml` configures:
   ```sh
   ddev start
   ```
3. Install the Composer dependencies:
   ```sh
   ddev composer install
   ```
4. Create your `.env` file:
   ```sh
   cp .env.example.dev .env
   ```
5. Set the application ID and security key:
   ```sh
   ddev craft setup/keys
   ```
6. Restore the initial database
   ```sh
   ddev import-db --file=seed.sql
   ```
7. Optionally replace the demo data with a fresh set:
   ```sh
   ddev craft demos/seed
   ```
   > The initial database has orders, customers, and reviews from when it was written. The seeder replaces them with new ones, with random content and recent dates.
8. Add a Craft account for yourself by following the prompts:
   ```sh
   ddev craft users/create --admin
   ```

> 💡 If you’re using a different local environment, see Craft’s [Server Requirements](https://craftcms.com/docs/5.x/requirements.html) and [Installation Instructions](https://craftcms.com/docs/5.x/install.html).

### Front End

Run `npm ci` with Node.js 24. (If you’ve installed [nvm](https://github.com/nvm-sh/nvm), run `nvm use`, then `npm ci`. DDEV users can run `ddev npm ci`.)

If you’ve chosen a different environment setup, make sure your `.env` is configured for it. These environment variables are specifically used by `webpack-dev-server`:

- `DEVSERVER_PUBLIC`
- `DEVSERVER_PORT`
- `DEVSERVER_HOST`
- `TWIGPACK_MANIFEST_PATH`
- `TWIGPACK_PUBLIC_PATH`

You can then run any of the development scripts found in `package.json`:

- `npm run serve` to build and automatically run webpack with hot module reloading for local development
- `npm run build` to build front end assets for production

> 💡 When using `npm run serve`, switch your site’s URL from `https://` to `http://`.

#### Tailwind CSS classes

Tailwind CSS only generates the classes it finds in `templates/` and `src/js/`, for both `serve` and `build`. The `@source` lines in `src/css/main.css` set where it looks.

Make sure full class names appear in your template, stylesheet, and JavaScript files.

❌ For example, don’t dynamically combine `text-red-` with a variable for this loop:

```twig
{% set classes = ['100', '500', '900'] %}
{% for class in classes %}
  <div class="text-red-{{ class }}"></div>	
{% endfor %}
```

✅ Loop through complete class names like so they each appear in full:
```twig
{% set classes = ['text-red-100', 'text-red-500', 'text-red-900'] %}
{% for class in classes %}
  <div class="{{ class }}"></div>	
{% endfor %}
```

If you can’t avoid programmatic concatenation, list the classes with [`@source inline()`](https://tailwindcss.com/docs/detecting-classes-in-source-files#safelisting-specific-utilities) in `src/css/main.css`.

### Updating the seed

The demo installs from `seed.sql`. To change the content, content model, or Craft version that it ships with, start from a fresh import, make your changes, and write the database back to `seed.sql`:

```sh
ddev import-db --file=seed.sql
ddev craft up
# Make your changes, then:
ddev craft demos/seed/export
```

`demos/seed/export` runs `demos/seed`, which replaces the orders, customers, and reviews with a fresh set and removes form submissions. It then removes revisions, trashed elements, pending jobs, and cached data, and writes `seed.sql`.

Commit `seed.sql` with the project config it matches.

### Testing

Cypress tests cover multiple parts of the website:

- **control panel** – make sure the content structure is properly defined.
- **front end** – check that the website’s different sections work as expected.
- **accessibility** – audit pages with [Lighthouse](https://developer.chrome.com/docs/lighthouse), which fails a page that scores below 90 for accessibility.

The tests run against `https://spoke-and-chain.ddev.site/` and sign in to the control panel as `admin@example.com` with the password `password`. Create that user, or override any of these with environment variables:

```sh
ddev craft users/create --admin --email=admin@example.com --password=password
```

```sh
CYPRESS_BASE_URL=https://example.test/ CYPRESS_CP_LOGIN=me@example.com CYPRESS_CP_PASSWORD=secret npx cypress run
```

Run the tests in Chrome, which the accessibility tests need (other browsers skip them):

```sh
npx cypress run --browser chrome
```

Open the Cypress app from the project root:

```sh
npx cypress open
```

Run accessibility tests only:

```sh
npx cypress run --browser chrome --spec "cypress/e2e/front/a11y/*.cy.js"
```

## Contributing

Thank you for considering contributing to this demo! It is generated by [Maestro](https://github.com/craftcms/maestro), which builds all of Craft's starter kits, so changes made directly in this repository are overwritten. Please make all contributions through Maestro.

## License

The source code of this project is licensed under the [BSD Zero Clause License](LICENSE.md) unless stated otherwise.

The imagery used by this project is the property of Marin Bikes, and used with permission. You are not free to use it for your own projects.
