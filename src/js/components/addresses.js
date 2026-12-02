// Fills an address's state select with the selected country's administrative areas, and hides it when there are none.
window.updateStateField = function(countryCode, stateSelectId) {
    const states = window.addressStates[countryCode] || {};
    const stateIds = Object.keys(states);
    const select = document.getElementById(stateSelectId);

    select.replaceChildren(...stateIds.map((id) => new Option(states[id], id)));
    document.querySelector(`label[for="${CSS.escape(stateSelectId)}"]`).hidden = !stateIds.length;
    document.getElementById(stateSelectId + '-field').hidden = !stateIds.length;
};
