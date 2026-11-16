// Problem 1
function findMax(arr) {
  return Math.max(...arr);
}

let numbers = [3, 5, 1, 8, 2];
let maxNumber = findMax(numbers);
console.log("The maximum number is:", maxNumber);

// Problem 2
function countWords(str) {
  return str.split(" ").length;
}

let sentence = "Hi my name is Shefaul Islam Shefa.";
let wordCount = countWords(sentence);
console.log("The number of words is:", wordCount);

// Problem 3
function calculateDifference(num1, num2) {
  return Math.abs(num1 - num2);
}

let diff = calculateDifference(10, 5);
console.log("The difference is:", diff);

// Problem 4
function filterEvenNumbers(arr) {
  let num = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      num.push(arr[i]);
    }
  }
  return num;
}

let evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log("The even numbers are:", evenNumbers);

// Problem 5
function sortArrayDescending(arr) {
  let sortedArr = arr.slice();
  return sortedArr.sort((a, b) => b - a);
}

let roll = [3, 5, 1, 8, 2];
let sortedNumbers = sortArrayDescending(roll);
console.log("The numbers in descending order are:", sortedNumbers);

// Problem 6
function isLeapYear(year) {
  if (year % 4 === 0 && year % 100 !== 0) {
    return true;
  }
  return false;
}

let year = 2020;
let isLeap = isLeapYear(year);
console.log(`Is ${year} a leap year?`, isLeap);

// Problem 7
function reverseString(str) {
  let reversedStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
  }
  return reversedStr;
}

let message = "Hello Bangladesh";
let reversedString = reverseString(message);
console.log("The reversed string is:", reversedString);

// Problem 8
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

let marks = [85, 90, 78, 92, 88];
let total = sumArray(marks);
console.log("The sum of the array is:", total);
