const words = ["madam", "hello", "level", "world"];

const result = words.filter(function(word) {
    let reverse = word.split("").reverse().join("");
    return word === reverse;
});

console.log(result);