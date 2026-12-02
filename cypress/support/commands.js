// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })
Cypress.Commands.add("cpVisit", (url, options) => {
    cy.visit('/' + Cypress.expose('CP_TRIGGER') + url, options)
})

// Craft rate-limits login requests (10 a minute from one IP by default),
// so each session is created once and restored for later tests.
Cypress.Commands.add("cpLogin", () => {
    cy.session('cpLogin', () => {
        cy.env(['CP_LOGIN', 'CP_PASSWORD']).then(({CP_LOGIN, CP_PASSWORD}) => {
            cy.cpVisit('/login')

            // The login page also has a hidden username field for resetting passwords.
            cy.get('input[name=username]:visible').type(CP_LOGIN);
            cy.get('input[name=password]:visible').type(CP_PASSWORD, {log: false});
            cy.contains('button', 'Sign in').click();
            cy.location('pathname').should('not.contain', '/login')
        })
    }, {cacheAcrossSpecs: true})
})

Cypress.Commands.add("login", () => {
    cy.session('login', () => {
        cy.env(['CP_LOGIN', 'CP_PASSWORD']).then(({CP_LOGIN, CP_PASSWORD}) => {
            cy.visit('/account/login')

            cy.get('input[name=loginName]').type(CP_LOGIN);
            cy.get('input[name=password]').type(CP_PASSWORD, {log: false});
            cy.get('#login-form').submit();
            cy.location('pathname').should('not.contain', '/login')
        })
    }, {cacheAcrossSpecs: true})
    cy.visit('/')
})

Cypress.Commands.add("runAudit", () => {
    const thresholds = Cypress.expose('LIGHTHOUSE_THRESHOLDS')

    cy.url()
        .then((url) => cy.task('lighthouse', {url, thresholds}, {timeout: 120000}))
        .then((failures) => {
            expect(failures.join('; '), 'Lighthouse scores below their thresholds').to.equal('')
        })
})

Cypress.Commands.add("setViewportSize", (size) => {
    if (Cypress._.isArray(size)) {
        cy.viewport(size[0], size[1])
    } else {
        cy.viewport(size)
    }
})

Cypress.Commands.add("addProductToCart", () => {
    cy.visit('/bikes')

    // Add a product to the cart
    cy.get('a.product-card').first()
        .click()

    cy.get('#buy button[type=submit]')
        .click({scrollBehavior: 'center'});
})

Cypress.Commands.add("navigateToCart", () => {
    cy.visit('/cart');
})
