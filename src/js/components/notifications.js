window.notifications = function() {
    return {
        duration: 3000,
        visible: false,
        type: 'notice',
        message: null,

        show: function(options) {
            if (options.type) {
                this.type = options.type;
            }

            if (options.message) {
                this.message = options.message;
            }

            this.visible = true;

            setTimeout(function() {
                this.visible = false;
            }.bind(this), this.duration);
        }
    }
};

window.addNotification = function(type = 'notice', message = null) {
    if (type && message) {
        window.dispatchEvent(new CustomEvent('notification', {
            detail: {
                type: type,
                message: message
            }
        }));
    }
};
