let original = "hello";
let upper    = original.toUpperCase();
let message = "Hello, World!";//double string
let name = "Dieudonne";//backtiks
let greeting = `Hello, ${name}!`;//backticks
console.log(original);
console.log(upper);
console.log(message);
console.log(greeting);
let quote1 = "She said, 'Hello!'";
let quote2 = 'He replied, "Hi there!"';
console.log(quote1);
console.log(quote2);
let sum = `The total is ${5 + 10}`;          // "The total is 15"we used the backtiks
console.log(sum);
let poem = `Roses are red,
Violets are blue,
JavaScript strings
Are flexible too.`;
console.log(poem);//using mult line string when no need for \n
let then = 'Roses are red,' +
           'Violets are blue';
           console.log(then);//mult line string we use concatenation(+)
