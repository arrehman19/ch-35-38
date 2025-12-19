// // Q1
// function currentDate() {
//     const now = new Date();
//     console.log(now);
// }

// // Q2
// function greetUser(firstName, lastName) {
//     let fullName = firstName + " " + lastName;
//     return "Hello, " + fullName + "! Welcome.";
// }

// // Q3
// function addNumbers(num1, num2) {
//     return num1 + num2;
// }

// // Q4
// function calculator(num1, num2, operator) {
//     switch (operator) {
//         case '+':   
//         return num1 + num2;
//         case '-':  
//          return num1 - num2;
//         case '*':  
//          return num1 * num2;
//         case '/':  
//          return num1 / num2;
//         case '%':
//             return num1 % num2;
//         default:
//             return "Invalid operator";
//     }

// Q5
// function squareNumber(num) {
//     return num * num;
// }

// Q6
// function factorial(num) {
//     if (num === 0 || num === 1) {
//         return 1;
//     } else {
//         return num * factorial(num - 1);
//     }
// }        

// Q7
// function countNumbers(start, end) {
//     for (let i = start; i <= end; i++) {
//         console.log(i);
//     }
// }       

// Q8
// function calculateHypotenuse(base, perpendicular) {
//     function calculateSquare(num) {
//         return num * num;
//     }
//     const baseSquare = calculateSquare(base);
//     const perpendicularSquare = calculateSquare(perpendicular);
//     return Math.sqrt(baseSquare + perpendicularSquare);
// }        

// Q9
// function calculateArea(width, height) {
//     return width * height;
// }    

// Q10
// function isPalindrome(str) {
//     const reversedStr = str.split('').reverse().join('');
//     return str === reversedStr;
// }


// Q11
// function convertToTitleCase(str) {
//     const words = str.toLowerCase().split(' ');
//     for (let i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }
//     return words.join(' ');
// }

// Q12
// function findLongestWord(str) {
//     const words = str.split(' ');
//     let longestWord = "";
//     for (let word of words) {    

//         if (word.length > longestWord.length) {
//             longestWord = word;
//         }
//     }
//     return longestWord;
// }        

// Q13
// function countOccurrences(str, char) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str.charAt(i) === char) {
//             count++;
//         }
//     }
//     return count;
// }

// Q14
// function calcCircumference(radius) {
//     return 2 * Math.PI * radius;
// }
// function calcArea(radius) {
//     return Math.PI * radius * radius;
// }
