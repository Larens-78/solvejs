const nums = [1, 2, 3, 4, 5, 6];

const odd = nums.filter(function(num) {
    return num % 2 !== 0;
});

console.log(odd);