const browser = require('../../../lighthouse-browsers')

describe('Contact', {browser}, () => {
    it("should pass the audits", function () {
        cy.visit('/contact')
        cy.runAudit()
    })
})
