const browser = require('../../../lighthouse-browsers')

describe('Homepage', {browser}, () => {
    it("should pass the audits", function () {
        cy.visit('/')
        cy.runAudit()
    })
})
