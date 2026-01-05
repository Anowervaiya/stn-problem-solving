// 1 Array Filtering and Mapping
const people = [
  { name: "Anower", age: 25, gender: "male" },
  { name: "Sara", age: 22, gender: "female" },
  { name: "John", age: 30, gender: "male" },
  { name: "Mina", age: 28, gender: "female" }
];

function getMaleNames(arr) {
  return arr
    .filter(person => person.gender !== "female")
    .map(person => person.name);
}

console.log(getMaleNames(people));

// 2 Object Manipulation 

const books = [
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { title: "Atomic Habits", author: "James Clear", year: 2018 },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999 }
];

function getBookTitles(bookArray) {
  return bookArray.map(book => book.title);
}

console.log(getBookTitles(books));




// 3 Function Composition


const square = num => num * num;
const double = num => num * 2;
const addFive = num => num + 5;

function composedFunction(num) {
  return addFive(double(square(num)));
}

console.log(composedFunction(3)); 




// 5 Find and Modify Object
const persons = [
  { name: "Anower", age: 25 },
  { name: "Bijoy", age: 30 }
];

function updateAge(arr, personName, newAge) {
  return arr.map(person =>
    person.name === personName
      ? { ...person, age: newAge }
      : person
  );
}

console.log(updateAge(persons, "Anower", 26));




// 6 Array Reduction 
const numbers = [1, 2, 3, 4, 5, 6, 8];

function sumEvenNumbers(arr) {
  return arr.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
}

console.log(sumEvenNumbers(numbers));



//7  Leap Year Checker
function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2025)); // false




// 8 Unique Values from Array
const duplicateNumbers = [1, 2, 3, 2, 4, 5, 3, 6];

function getUniqueValues(arr) {
  return [...new Set(arr)];
}

console.log(getUniqueValues(duplicateNumbers));