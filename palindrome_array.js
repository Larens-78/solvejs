let arr = ["madam", "hello", "level", "word"];
let result = [];
for (let i = 0; i < arr.length; i++) {
  let word = arr[i];
  let rev = "";
  for (let j = word.length - 1; j >= 0; j--) {
    rev += word[j];
  }
  if (word === rev) {
    result.push(word);
  }
}
console.log(result);
