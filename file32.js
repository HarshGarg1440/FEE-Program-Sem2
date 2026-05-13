let fruits=["apple","banana","apple","orange","banana"];
let count=fruits.reduce(function(acc,fruit){
    acc[fruit]=(acc[fruit]||0)+1;
    return acc;
},{});
console.log(count);