# Task of Day 30
- Create two numbers a = 10 and b = 3. Perform and log: a + b, a - b, a * b, a / b, a % b.
- Write: let x = 5; x = x + 3; Now rewrite the same using +=. Do the same for -=, *=, /=.
- let count = 5; Use count++ and log value before and after. Repeat for count–.
- Compare two values: 5 == “5” and 5 === “5”. Observe difference.
```
5 == "5" // Output -> true
5 === "5" // Output -> false
```
- Check if 10 is greater than 5, less than 20, and equal to 10.
```
console.log((10 > 5) && (10 < 20) && (10 === 10)) // Output -> true
```
- Try logical AND and OR:
true && false
```
Output = false
```
true || false
```
Output = true
```
!(true)
```
Output = false
```
- Predict the result of:
(5 > 3 && 10 > 8)
```
Output = true
```
(5 > 3 || 10 < 8)
```
Output = true
```
- Bitwise (light intro): Evaluate 5 & 1 and 5 | 1.
```
5&1 = 1
5|1 = 5
```
Write result and your observation (no deep explanation needed now).
**Answer:** The bitwise and & or are used to perform operations bitwise first the numbers are converted into bits performed AND & OR. 

---
- Predict output of:
```
console.log(a);
var a = 10
```
**Answer:** Output is undefined
- Predict output of:
```
console.log(b);
let b = 10
```
**Answer:** Error: b cannot be accessed before initialisation 
- Predict output of:
```
test()
function test() { console.log(“Hello”) }
```
**Answer:** Output is Hello
- Try writing a function expression before initialization and call it:
```
hello()
var hello = function() { console.log(“Hi”) }
```
**Answer:** Error: hello is not a function

Write what happened and why. Write one sentence: What gets hoisted? What does not get hoisted fully?
<br>
**Answer:** Function declarations are hoisted means they can be called before declaration while function expression aren't hoisted so they cause an error if they are called before declaration.
