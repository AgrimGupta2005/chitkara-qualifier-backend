const getFibonacci = (n) => {
    if (typeof n !== 'number' || n < 0) return [];
    if (n === 0) return [];
    if (n === 1) return [0];
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib.slice(0, n);
};

const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};

const getPrimes = (arr) => {
    if (!Array.isArray(arr)) return [];
    return arr.filter(num => typeof num === 'number' && Number.isInteger(num) && isPrime(num));
};

const getGCD = (a, b) => {
    while (b) {
        [a, b] = [b, a % b];
    }
    return a;
};

const getLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = (Math.abs(result * arr[i])) / getGCD(result, arr[i]);
    }
    return result;
};

const getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = getGCD(result, arr[i]);
    }
    return result;
};

module.exports = {
    getFibonacci,
    isPrime,
    getPrimes,
    getLCM,
    getHCF
};
