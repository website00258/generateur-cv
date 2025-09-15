function debounce(func, delay) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), delay);
    };
}

function getObjectValue(obj, path) {
    if (!path) return undefined;
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

function setObjectValue(obj, path, value) {
    if (!path) return;
    const keys = path.split('.');
    const lastKey = keys.pop();
    const target = keys.reduce((acc, key) => {
        if (acc[key] === undefined) {
            acc[key] = {};
        }
        return acc[key];
    }, obj);
    target[lastKey] = value;
}
