/**
 * JDEventEmitter - Mixin para gestión de eventos personalizados
 */
class JDEventEmitter {
    constructor() {
        this._events = {};
    }

    on(evento, callback) {
        if (!this._events[evento]) this._events[evento] = [];
        this._events[evento].push(callback);
        return this;
    }

    off(evento, callback) {
        if (!this._events[evento]) return this;
        this._events[evento] = this._events[evento].filter(cb => cb !== callback);
        return this;
    }

    emit(evento, ...args) {
        if (!this._events[evento]) return false;
        this._events[evento].forEach(cb => cb.apply(this, args));
        return true;
    }

    once(evento, callback) {
        const wrapper = (...args) => {
            callback.apply(this, args);
            this.off(evento, wrapper);
        };
        this.on(evento, wrapper);
        return this;
    }
}