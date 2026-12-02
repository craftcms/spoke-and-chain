const focusableSelector = 'button, [href], input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

window.openModal = function(type = 'slideout', previousFocusSelector = null) {
    if (previousFocusSelector) {
        window.previousFocus = previousFocusSelector;
    }

    window.dispatchEvent(new CustomEvent('openmodal', { detail: type }));
};

window.closeModal = function() {
    window.dispatchEvent(new CustomEvent('closemodal'));
};

// Returns focus to the element that opened the modal.
window.restoreModalFocus = function() {
    const previousFocusEl = window.previousFocus ? document.querySelector(window.previousFocus) : null;

    if (previousFocusEl) {
        previousFocusEl.focus();
        window.previousFocus = null;
    }
};

// Keeps Tab and Shift+Tab within the modal body.
window.trapModalFocus = function(e) {
    if (e.key !== 'Tab') {
        return;
    }

    const focusableElements = document.getElementById('modal-body').querySelectorAll(focusableSelector);
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === first && last) {
        last.focus();
        e.preventDefault();
    } else if (!e.shiftKey && document.activeElement === last && first) {
        first.focus();
        e.preventDefault();
    }
};
