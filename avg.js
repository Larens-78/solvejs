const marks = [80, 90, 70, 60];

const sum = marks.reduce(function(total, mark) {
    return total + mark;
}, 0);

const average = sum / marks.length;

console.log(average);