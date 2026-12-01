let first = "Hello";
let second = "World";
let combined = first + " " + second  ;   // "Hello, World!"

let text = "Hello";
text += " there";                              // "Hello there"
console.log(combined);
console.log(text);
let module = 'graphicdesign';
console.log(module.length);//13
console.log(module.charAt(8));//e
console.log(module[2]);//a
console.log(module[module.length -1]);//n

let message = "Hello\tWorld!";
console.log(message);

let tet = "Hello Hello";
console.log(tet.lastIndexOf("Hello"));

let et = "JavaScript";
console.log(et.substring(0, 4));// start positioning is included while eding one is not included.

let xt = "Apple,Banana,Orange";
let fruits = xt.split(",");
console.log(fruits);

let ext = "I love JavaScript";
console.log(ext.search("JavaScript"));
//it searches for a specific value and returns it's position.

let password = "1234";
if (password === "1234") {
    console.log("Access granted");
} else {
    console.log("Wrong password");
}//use of if conditionals in string.

let word = "Hello";

for (let i = 0; i < word.length; i++) {
    console.log(word[i]);
} //used to process each  Character.

const ruits = ['apple', 'banana'];
const veggies = ['carrot', 'potato'];

// Merge veggies into fruits
const food = ruits.concat(veggies);

console.log(food);    // ['apple', 'banana', 'carrot', 'potato']
console.log(ruits);  // ['apple', 'banana'] (Original remains unchanged)
