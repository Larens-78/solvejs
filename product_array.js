const nums = [1, 2, 3, 4];

const product = nums.reduce(function(total, num) {
    return total * num;
}, 1);

console.log(product);