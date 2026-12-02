const sumAll = function(intA, intB) {
    if (!Number.isInteger(intA) || !Number.isInteger(intB)) return "ERROR";
    if (intA < 0 || intB < 0) return "ERROR";

    let numbers = Array.from(arguments).sort((a, b) => a - b);

    for (let index = numbers[1] - 1; index > numbers[0]; index--) {
        numbers.splice(1, 0, index);
    }

    let result = numbers.reduce((sum, currentValue) => sum + currentValue, 0);

    return result;

};

// Do not edit below this line
module.exports = sumAll;
