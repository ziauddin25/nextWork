export function debounce (func, limit) {
    let timerId;

    return function (...args) {
        clearTimeout(timerId);

        timerId = setTimeout(() => {
            func.apply(this, args)
        }, limit);
    }
}

export function throttle (func, limit) {
    let inThrottle = false;

    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);

            inThrottle = true;

            setTimeout(() => {
                inThrottle = false
            }, limit);
        }
    }
};