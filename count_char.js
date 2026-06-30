const words = ["JS", "React", "Node"];

const count = words.reduce(function(total, word) {
    return total + word.length;
}, 0);

console.log(count);