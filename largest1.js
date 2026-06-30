const nums = [10, 80, 20, 90, 50];

const max = nums.reduce(function(largest, num) {
    if (num > largest) {
        return num;
    }
    return largest;
});

console.log(max);