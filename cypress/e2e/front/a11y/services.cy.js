const browser = require('../../../lighthouse-browsers')

describe('Services', {browser}, () => {
    it("should pass the audits", function () {
        cy.visit('/services')
        cy.runAudit()
    })
})
