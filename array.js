const nums = [10, 20, 30, 40];

const sum = nums.reduce(function(total, num) {
    return total + num;
}, 0);

console.log(sum);