import './commands'
import './disable-smooth-scroll'

// Browsers report this when a ResizeObserver callback causes another resize; it’s harmless.
Cypress.on('uncaught:exception', (err) => !err.message.includes('ResizeObserver loop'))
