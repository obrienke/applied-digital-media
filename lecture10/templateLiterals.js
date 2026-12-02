let name = "Kevin";
let age = 52;

let message = "Hello " + name + ". Can't believe you are " + age + " years of age. You look so much younger.";

console.log(message);

message = `Hello ${name}. 
Can't believe you are ${age} years of age. You look so much younger.` 

console.log(message);

let num1 = 10;
let num2 = 57;

let result = `${num1} + ${num2} = ${num1 + num2}`
console.log(result)

name = "Terry";
let output = `<h2>Famous Wrestlers</h2>
<p>${name} was the real first         name of Hulk Hogan<p>`

console.log(output);

document.getElementById("output").innerHTML = output;
document.getElementById("test").textContent = output;

function double(){
    return 2 * 2;
}

console.log(`${double()}`);
console.log(`${double}`);