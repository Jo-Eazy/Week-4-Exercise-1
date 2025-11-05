function multiply(a, b, c) {
    if (a === b || b === c || a === c) {
        throw new Error("Arguments must not be the same number.");
    }
    return a * b * c;
}

const convertToSeconds = function(minutes) {
    return minutes * 60;
};

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * (5 / 9);
}

function reverseString(str) {
    return str.split("").reverse().join("");
}

function countVowels(sentence) {
    return (sentence.match(/[aeiou]/gi) || []).length;
}0

function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

//Building Blocks for using the functions
//console.log(multiply(2, 3, 4));
//console.log(convertToSeconds(5));
//console.log(fahrenheitToCelsius(32));
//console.log(reverseString("drawer"));
//console.log(countVowels("Jose"));
//console.log(isPrime(2));
//console.log(isPrime(9));
//console.log(isPrime(13));
//console.log(isPrime(16));