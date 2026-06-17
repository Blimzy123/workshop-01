// variable is created using the let keyword, to assign a value to a variable  we use the assignment operator (=) and then the value we want to assign to the variable.
let favouriteFood = "pizza";
console.log(favouriteFood + " and sushi");
// a variable can be reassigned to a new value, but it cannot be redeclared within the same scope.
favouriteFood = "sushi";
console.log(favouriteFood + " and pizza");
// values can be of different data types, such as strings, numbers, booleans,BigInt, symbols, null, and undefined.data types are divided into two categories: primitive and non-primitive. Primitive data types include strings, numbers, booleans, BigInt, symbols, null, and undefined. Non-primitive data types include objects and arrays and functions.
let favouriteNumber = 42;
console.log("My favourite number is " + favouriteNumber);
let isJavaScriptFun = true;
console.log("Is JavaScript fun? " + isJavaScriptFun);

// No 2  OPERATORS
// 1. Arithmetic Operators: These operators are used to perform mathematical operations on numbers. Examples include + (addition), - (subtraction), * (multiplication), / (division), and % (modulus).
let a = 10;
let b = 5;
let c = a + b;
console.log("The sum of a and b is: " + c);
// 2. Comparison Operators: These operators are used to compare two values and return a boolean result (true or false). Examples include == (equal to), === (strict equal to), != (not equal to), !== (strict not equal to), > (greater than), < (less than), >= (greater than or equal to), and <= (less than or equal to).
let x = 10;
let y = 20;
console.log("Is x equal to y? " + (x == y));
console.log("Is x greater than y? " + (x > y));
5==5; // true
5==="5"; // false
5!=5; // false
5!=="5"; // true
// 3. Logical Operators: These operators are used to combine multiple boolean expressions and return a boolean result. Examples include && (logical AND), || (logical OR), and ! (logical NOT).
let isSunny = true;
let isWarm = false;
console.log("Is it sunny and warm? " + (isSunny && isWarm));
console.log("Is it sunny or warm? " + (isSunny || isWarm));
console.log("Is it not sunny? " + (!isSunny));
let age = 20;
if (age >= 18) {
    console.log("You are eligible to vote.");
    }else {
    console.log("You are not eligible to vote.");
    }
    // there is an "else if" log, which is use to check multiple conditions. It allows you to specify additional conditions to check if the previous conditions are false.
let score = 85;
if (score >= 90) {
    console.log("You got an A!");
} else if (score >= 80) {
    console.log("You got a B!");
} else if (score >= 70) {
    console.log("You got a C!");
} else if (score >= 60) {
    console.log("You got a D!");
} else {
    console.log("You got an F!");
}
// when working with if statements,we often use logical operators because they allow us to combine multiple conditions and create more complex decision-making logic. For example, we can use the logical AND operator (&&) to check if two conditions are true before executing a block of code. We can also use the logical OR operator (||) to check if at least one of multiple conditions is true. This helps us to create more flexible and powerful if statements that can handle a wider range of scenarios.
if (age >= 18 && hasTicket) {
    console.log("grant access.");
  }
  if (isAdmin || isModerator) {
    console.log("grant access.");
}
if (!isLoggedIn) {
  console.log("Redirect to login page.");
}
// LOOPS
// Loops are used to perform repetitive tasks, such as iterating over arrays, processing data, or executing a block of code multiple times based on a condition. They help to reduce code duplication and improve efficiency by allowing us to automate repetitive tasks.
// 1. For Loop: A for loop is used to repeat a block of code a specific number of times. It consists of three parts: the initialization, the condition, and the increment/decrement. The syntax is as follows:
for (initialization; condition; increment/decrement) {
    // code to be executed
    for (let i = 1; i <=10; i++) {
        console.log(i);                         
    }
} 
// 2. While Loop: A while loop is used to repeat a block of code as long as a specified condition is true. The syntax is as follows:
while (condition) {
    // code to be executed
    let i = 1;
    while (i < 10) {
        console.log(i);
        i++;
    }
}
// 3. Do-While Loop: A do-while loop is similar to a while loop, but it guarantees that the block of code will be executed at least once, even if the condition is false. The syntax is as follows:
do {
    // code to be executed
    let i = 1;      
    do {
        console.log(i);
        i++;
    } while (i < 10);
}
// 4. For...of Loop: A for...of loop is used to iterate over iterable objects, such as arrays, strings, and maps. The syntax is as follows:
let fruits = ["apple", "banana", "orange"];
for (let fruit of fruits) {
    console.log(fruit);
}   
// 5. For...in Loop: A for...in loop is used to iterate over the properties of an object. The syntax is as follows:
let person = {
    name: "John",
    age: 30,
    city: "New York"
};     
for (let property in person) {
    console.log(property + ": " + person[property]);
};



