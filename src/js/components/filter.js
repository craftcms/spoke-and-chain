window.filterPreviousState = {
    type: '',
    colors: [],
    materials: [],
    sort: '',
    minPrice: '',
    maxPrice: '',
};
window.filterPreviousStates = [];

window.filter = function() {
    return {
        showFilters: false,
        type: '',
        colors: [],
        materials: [],
        sort: '',
        minPrice: '',
        maxPrice: '',
        _nt: null,
        state: {},
        saveState: true,
        focusElement: null,

        // Not named init(), which Alpine 3 calls on its own without arguments.
        setup(state, $nextTick) {
            let _this = this;
            this._nt = $nextTick;
            console.log(state);
            this.setFromState(state);

            // Using window variables to avoid alpine proxying all the data
            window.addEventListener('saveFilterState', function(ev) {
                window.filterPreviousStates.push(window.filterPreviousState);
                window.filterPreviousState = ev.detail;
            });

            window.addEventListener('popstate', function(e) {
                if (window.filterPreviousStates.length) {
                    var filterPreviousState = window.filterPreviousStates.pop();
                    e.preventDefault();
                    _this.setFromState(filterPreviousState);
                    _this.saveState = false;
                    _this.refresh();
                }
            });

            // Not htmx.on(), which waits for a DOMContentLoaded event that has already fired when Alpine starts.
            document.body.addEventListener('htmx:afterSwap', function(event) {
                if (event.detail.target.getAttribute('id') == 'filter') {
                    // Save the next filter change again after restoring one from history.
                    _this.saveState = true;

                    _this._nt(function() {
                        var el = _this.focusElement ? document.querySelector('#' + _this.focusElement) : null;
                        // Re-focus the element that made the call.
                        if (el) {
                            el.focus();
                            _this.focusElement = null;
                        }
                    });
                }
            });
        },

        setFromState(state) {
            this.type = state.type;
            this.colors = state.colors;
            this.materials = state.materials;
            this.sort = state.sort;
            this.minPrice = state.minPrice;
            this.maxPrice = state.maxPrice;
        },

        toggle(key, value, $event) {
            var idx = this[key].indexOf(value);
            if (idx == -1) {
                this[key].push(value);
            } else {
                if (this[key].length == 1) {
                    this[key] = [];
                } else {
                    delete this[key][idx];
                }
            }

            this.refresh();
        },

        clear() {
            this.type = '';
            this.colors = [];
            this.materials = [];
            this.sort = '';
            this.minPrice = '';
            this.maxPrice = '';

            this.refresh();
        },

        setType(val, $event) {
            var el = $event.target || $event.srcElement;

            this.focusElement = el.id;
            this.type = val == this.type ? '' : val;

            this.refresh();
        },

        refresh() {
            var _this = this;
            // always hide mobile filter list when selecting a filter
            this.showFilters = false;

            this._nt(function() {
                htmx.trigger(htmx.find('#filter'), 'refresh');
            });
        }
    };
};