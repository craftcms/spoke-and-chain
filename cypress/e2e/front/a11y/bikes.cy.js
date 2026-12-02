const browser = require('../../../lighthouse-browsers')

describe('Bikes', {browser}, () => {
    it("should pass the audits", function () {
        cy.visit('/bikes')
        cy.runAudit()
    })
})
