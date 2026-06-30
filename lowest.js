const nums = [10, 80, 20, 90, 50];

const min = nums.reduce(function(smallest, num) {
    if (num < smallest) {
        return num;
    }
    return smallest;
});

console.log(min);