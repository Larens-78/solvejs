const numbers=[10,20,30,40,50];
let small=numbers[0];
for(let i=1;i<numbers.length;i++){
    if(numbers[i]<small){
        small=numbers[i];
    }
}
console.log(small);