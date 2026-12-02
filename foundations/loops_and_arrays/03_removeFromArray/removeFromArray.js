const removeFromArray = function(array, ...otherArguments) {
    if (arguments.length === 1 && Array.isArray(array)) return array;
    let argumentSet = new Set(otherArguments);
    const filteredArray = array.filter((element) => !argumentSet.has(element));
    return filteredArray;
};

// removeFromArray([1,2,3],3,4)
// Do not edit below this line
module.exports = removeFromArray;
