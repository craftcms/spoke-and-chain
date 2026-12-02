const sizes = require('../../viewport-sizes')

sizes.forEach((size) => {
    describe(`Articles on ${size} screen`, () => {
        beforeEach(function() {
            cy.setViewportSize(size)
        })

        it(`should list articles`, function () {
            cy.visit('/articles')

            cy.get('a.article-card')
                .its('length')
                .should('be.gt', 0)
        })
    })
})
