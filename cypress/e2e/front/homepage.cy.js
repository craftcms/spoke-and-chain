const sizes = require('../../viewport-sizes')

sizes.forEach((size) => {
    describe(`Homepage on ${size} screen`, () => {
        beforeEach(function() {
            cy.setViewportSize(size)
        })

        it(`should show a “Let’s Ride!” button`, function () {
            cy.visit('/')

            cy.get('.aspect-ratio-hero-home a.button')
                .contains("Let's Ride!")
        })

        it(`should show bike categories`, function () {
            cy.visit('/')

            cy.get('a.category-card')
                .its('length')
                .should('be.gt', 0)
        })
    })
})
