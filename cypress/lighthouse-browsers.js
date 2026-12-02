// Lighthouse needs a Chromium browser other than Electron, so the a11y specs skip the others.
const browsers = ['chrome', 'chrome-for-testing', 'chromium', 'edge'];

module.exports = browsers;
