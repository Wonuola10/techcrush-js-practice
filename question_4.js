/*Given the array below, write code to:
1. Add 'pineapple' to the end
2. Remove the first item
3. Log the updated array and its length
const fruits = ["mango", "orange", "banana"];*/

const fruits = ["mango", "orange", "banana"];
fruits.push("Pineapple");

//Remove the first item
let firstFruits = ("mango");
fruits.shift();

//Log updated array and its length
console.log(fruits);
console.log(fruits.length);