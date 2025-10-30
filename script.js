// Create two numbers a = 10 and b = 3. Perform and log: a + b, a - b, a * b, a / b, a % b.

let a = 10, b = 3;
console.group("Arithmetic Operator:");
console.log(`${a} + ${b} = ${a + b}`)
console.log(`${a} - ${b} = ${a - b}`)
console.log(`${a} * ${b} = ${a * b}`)
console.log(`${a} / ${b} = ${a / b}`)
console.log(`${a} % ${b} = ${a % b}`)
console.groupEnd();

// Write: let x = 5; x = x + 3; Now rewrite the same using +=. Do the same for -=, *=, /=.
let x = 5;
// x = x + 3;
console.group("Assignment Operator:");
console.log(`x+=3 -> ${x+=3}`)
x = 5;
console.log(`x-=3 -> ${x-=3}`)
x = 5;
console.log(`x*=3 -> ${x*=3}`)
x = 5;
console.log(`x/=3 -> ${x/=3}`)
console.groupEnd();

// let count = 5; Use count++ and log value before and after. Repeat for count–.
let count = 5;
console.group("Unary Operator:");
console.log(`count++ = ${count++}`)
console.log(`count = ${count}`)
console.log(`count-- = ${count--}`)
console.log(`count = ${count}`)
console.groupEnd();

// Age condition
let age1 = 10;
let age2 = 20;

function checkAge(age) {
    if(age > 18) {
        console.log("Adult")
    }else {
        console.log("Minor")
    }
}

console.group("Age checker: ")
checkAge(age1)
checkAge(age2)
console.groupEnd()

// Ternary Operator
let score = 40;
console.group("Ternary Operator: ")
console.log(`score > 35 ? "Pass":"Fail"`);
console.log(score > 35 ? "Pass":"Fail");
console.groupEnd()