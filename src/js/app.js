import '../css/main.css';

import Alpine from 'alpinejs';
import './components/addresses';
import './components/filter';
import './components/header';
import './components/modal';
import './components/notifications';
import './components/productNav';
import './components/quickReplace';
import './components/sliders';

// Init sliders
window.sliders()

// Start Alpine once the page has loaded, as Alpine 2 did, so htmx from Sprig is defined.
window.Alpine = Alpine;
document.addEventListener('DOMContentLoaded', () => Alpine.start());
