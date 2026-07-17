"use strict";
// Part one :

/* 1. Convert the string "123" to a number and add 7. (0.5 Grade)
    • Output Example: 130*/

let stringOfNumber = "123";
let result = Number(stringOfNumber);
console.log(result + 7);

/* 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
    • Input Example: 0
    • Output Example: "Invalid"*/

let inputValue = 0;
if (!inputValue) {
  console.log("Invalid");
}

/* 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
• Output Example:1, 3, 5, 7, 9 */

for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) {
    continue;
  }
  console.log(i);
}

/* 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
• Input Example: [1, 2, 3, 4, 5]
• Output Example: [2,4] */
let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter((num) => num % 2 == 0);
console.log(evenNumbers);

/* 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
• Input Example: [1, 2, 3], [4, 5, 6]
• Output Example: [1, 2, 3, 4, 5, 6] */

let firstArray = [1, 2, 3];
let secondArray = [4, 5, 6];
let mergedArray = [...firstArray , ...secondArray];
console.log(mergedArray);

/* 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
• Input Example: 2
• Output Example: “Monday” */

let key = 2;
switch (key) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
}

/* 7. Create an array of strings and return their lengths using map method (0.5 Grade)
• Input: ["a", "ab", "abc"]
• Output Example: [1, 2, 3] */
let stringArray = ["a", "ab", "abc"]
let lengthArray = stringArray.map(str => str.length)
console.log(lengthArray);


/* 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
• Input Example: 15
• Output Example: “Divisible by both” */

function divisibility(n) {
  if (n % 5 == 0 && n % 3 == 0) {
    console.log("Divisible by both");
  }
}
divisibility(15);

/* 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
• Input Example: 5
• Output Example: 25 */

const square = (n) => console.log(n ** 2);
square(5);

/* 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
• Input Example: const person = {name: 'John', age: 25}
• Output Example: 'John is 25 years old' */

let user = {
  name: "John",
  age: 25,
};
function destructuring(user) {
  let { name, age } = user;
  console.log(`${name} is ${age} years old`);
}
destructuring(user);

/* 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
• Input Example: 1, 2, 3, 4, 5
• Output Example: 15 */

function sum(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  console.log(total);
}
sum(1, 2, 3, 4, 5);

/* 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
• Output Example: “Success” */

function test(){
    return new Promise ((resolve)=> {
        setTimeout(() => {
        resolve("Success");
    }, 3000);
    })
}
test().then(success=> console.log(success)) 

/* 13. Write a function to find the largest number in an array. (0.5 Grade)
• Input Example: [1, 3, 7, 2, 4]
• Output Example: 7 */

function findLargestNumber(numbers) {
  let largestNumber = numbers[0];
  for (let num of numbers) {
    if (num > largestNumber) {
      largestNumber = num;
    }
  }
  console.log(`Largest Number is ${largestNumber}`);
}
findLargestNumber([1, 3, 7, 2, 4]);

/* 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
• Input Example: name: "John", age: 30}
• Output Example: ["name", "age"] */

let userInformation = {
  name: "John",
  age: 25,
};
function convertToArray(object) {
  let newArray = Object.keys(object);
  console.log(newArray);
}
convertToArray(userInformation);

/* 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
• Input: "The quick brown fox"
• Output: ["The", "quick", "brown", "fox"] */

let word = "The quick brown fox";
console.log(word.split(" "));
