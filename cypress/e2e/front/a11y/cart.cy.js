const browser = require('../../../lighthouse-browsers')

describe('Cart', {browser}, () => {
    it("should pass the audits", function () {
        cy.visit('/cart')
        cy.runAudit()
    })
})
