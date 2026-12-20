//Q1. Create and Print a String
{
  let str = "Hello javascript";
  console.log(str);
}
//Q2. Join Two Strings
{
let firstname = "Arvind";
let lastname = "kunwar";
let fullname = firstname + " " +lastname;
console.log(fullname);
}
//Q3. Print String Length
{
let str = "JavaScript is Easy";
console.log("Length:", str.length);
}

//Q4. Access First and Last Characters
{
  let str = "Javascript";
  let first = str[0];
  let last = str[str.length-1];
  console.log("first", first);
  console.log("last", last);
}
//Q5. Access a Character Using charAt()
{
  let str = "Programming";
  let result = str.charAt(4);
  console.log("Charactor", result);

}
//Q6. Print Every Character Using a Loop
{
  let str = "HELLO";
  for(let i = 0; i<str.length;i++){
    console.log(str[i]);
  }
}
//Q7. Print String in Reverse Order
{
  let str = "JAVASCRIPT";
  let reverse = "";
  for(let i = str.length - 1; i >=0; i-- ){
    reverse = reverse + str[i];
  }
  console.log(reverse);
}
//Q8. Count Vowels in a String
{
  let str = "JavaScript Programming";
  let count = 0;
  for(let i = 0; i < str.length; i++){
    let ch = str[i].toLowerCase();
    if(ch === "a" ||
      ch === "e" ||
      ch === "i" ||
      ch === "o" ||
      ch === "u" 
    ){
      count++;
    }
  }
  console.log("Total Vowels", count);
  
}
//Q9. Count Consonants in a String
{
  let str = "Hello World";
let count = 0;

for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();

    if (
        ch >= "a" && ch <= "z" &&
        ch !== "a" &&
        ch !== "e" &&
        ch !== "i" &&
        ch !== "o" &&
        ch !== "u"
    ) {
        count++;
    }
}

console.log("Total Consonants:", count);
  
}
//Q10. Count Letters, Digits and Spaces
{
  let str = "JavaScript 2026 Course";

let letters = 0;
let digits = 0;
let spaces = 0;

for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (
        (ch >= "a" && ch <= "z") ||
        (ch >= "A" && ch <= "Z")
    ) {
        letters++;
    }
    else if (ch >= "0" && ch <= "9") {
        digits++;
    }
    else if (ch === " ") {
        spaces++;
    }
}

console.log("Letters:", letters);
console.log("Digits:", digits);
console.log("Spaces:", spaces);
}

//Q11. Convert to Uppercase
{
let str = "hello javascript";

console.log(str.toUpperCase());
}

//Q12. Convert to Lowercase
{
let str = "HELLO JAVASCRIPT";

console.log(str.toLowerCase());
}
//Q13. Convert First Character to Uppercase
{
let str = "javascript programming";

let result = str[0].toUpperCase() + str.slice(1);

console.log(result);
}


//Q14. Convert First Letter of Every Word to Uppercase
{
let str = "welcome to ai and coding institute";

let words = str.split(" ");

for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
}

console.log(words.join(" "));
}


//Q15. Toggle the Case of Every Character
{
let str = "JaVaScRiPt";
let result = "";

for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i].toUpperCase()) {
        result += str[i].toLowerCase();
    } else {
        result += str[i].toUpperCase();
    }
}

console.log(result);
}
//Q16. Extract a String Using slice()
{
let str = "JavaScript";

console.log(str.slice(0, 4));
}

//Q17. Extract the Last Six Characters
{
let str = "JavaScript";

console.log(str.slice(-6));
}

//Q18. Extract a String Using substring()
{
let str = "JavaScript Programming";

console.log(str.substring(4, 10));
}

//Q19. Extract the First Three Characters
{
let str = "Programming";

console.log(str.slice(0, 3));
}

//Q20. Extract the Middle Portion of a String
{
let str = "JavaScript";

console.log(str.slice(3, 8));

}
//Q21. Check a Substring Using includes()
{
let str = "Welcome to JavaScript Programming";

console.log(str.includes("JavaScript"));
}

//Q22. Search for a Missing Word
{
let str = "I am learning JavaScript";

console.log(str.includes("Python"));
}

//Q23. Check Using startsWith()
{
let str = "Hello World";

console.log(str.startsWith("Hello"));
}

//Q24. Check Using endsWith()
{
let str = "student_report.pdf";

console.log(str.endsWith(".pdf"));
}


//Q25. Find the First Position Using indexOf()
{
let str = "JavaScript";

console.log("Index:", str.indexOf("a"));
}

//Q26. Find the Last Position Using lastIndexOf()
{
let str = "JavaScript";

console.log("Index:", str.lastIndexOf("a"));
}

//Q27. Find the Position of a Word
{
let str = "AI and Coding Institute";

console.log("Index:", str.indexOf("Coding"));
}

//Q28. Check Whether a Character Exists
{
let str = "JavaScript";

if (str.includes("z")) {
    console.log("Found");
} else {
    console.log("Not Found");
}

}
//Q29. Replace a Word Using replace()
{
let str = "Hello World";

console.log(str.replace("World", "JavaScript"));
}

//Q30. Replace a Character
{
let str = "JavaScript";

console.log(str.replace("a", "@"));
}


//Q31. Replace All Occurrences
{
let str = "Java is popular. Java is powerful.";

console.log(str.replaceAll("Java", "Python"));
}

//Q32. Remove Extra Spaces Using trim()
{
let str = "       Hello JavaScript      ";

console.log(str.trim());
}

//Q33. Remove Spaces from the Beginning
{
let str = "       Welcome to AICI      ";

console.log(str.trimStart());
}

//Q34. Remove Spaces from the End
{
let str = "       Welcome to AICI       ";

console.log(str.trimEnd());
}

//Q35. Split a String into Words
{
let str = "JavaScript is very easy";

console.log(str.split(" "));
}

//Q36. Split a String into Characters
{
let str = "HELLO";

console.log(str.split(""));
}

//Q37. Split a String Using a Comma
{
let str = "Apple,Mango,Banana,Orange";
console.log(str.split(","));
}

//Q38. Join an Array into a String
{
let arr = ["I", "Love", "JavaScript"];

console.log(arr.join(" "));
}

//Q39. Join Words Using a Hyphen
{
let arr = ["2026", "12", "16"];

console.log(arr.join("-"));
}

//Q40. Concatenate Two Strings
{
let first = "Hello";
let second = "JavaScript";

console.log(first.concat(second));
}

//Q41. Concatenate Strings with a Space
{
let firstName = "Rahul";
let lastName = "Kumar";

console.log(firstName.concat(" ", lastName));
}

//Q42. Create a Greeting Using Template Literals
{
let name = "Rahul";

console.log(`Hello, ${name}! Welcome to JavaScript.`);
}

//Q43. Calculate and Display Sum Using Template Literals
{
let a = 10;
let b = 20;

console.log(`The sum of ${a} and ${b} is ${a + b}.`);
}

//Q44. Create a Student Introduction
{
let name = "Amit";
let age = 20;
let course = "Full Stack Development";

console.log(`My name is ${name}. I am ${age} years old. I am learning ${course}.`);
}

//Q45. Repeat a String Using repeat()
{
let str1 = "Hello";

console.log(str1.repeat(3).split("").join(""));
// Use repeat with a space between repetitions:
console.log(str1.repeat(3).replace(/Hello/g, "Hello").trim());


//For the required output, the simplest correct solution is:
let str = "Hello";

console.log(`${str} ${str} ${str}`);
}

//Q46. Create a Pattern Using repeat()
{
let str = "*";

console.log(str.repeat(5));
}

//Q47. Check Whether a String Is a Palindrome
{
let str = "Madam";

let lower = str.toLowerCase();
let reverse = "";

for (let i = lower.length - 1; i >= 0; i--) {
    reverse += lower[i];
}

if (lower === reverse) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}
}


//Q48. Reverse a String Without reverse()
{
let str = "HELLO WORLD";
let reverse = "";

for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
}

console.log(reverse);
}

//Q49. Count the Occurrence of a Character
{
let str = "JavaScript Programming";
let target = "a";
let count = 0;

for (let i = 0; i < str.length; i++) {
    if (str[i].toLowerCase() === target.toLowerCase()) {
        count++;
    }
}

console.log("Occurrence:", count);
}

//Q50. Find the First Non-Repeating Character
{
let str = "swiss";

for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j < str.length; j++) {
        if (str[i] === str[j]) {
            count++;
        }
    }

    if (count === 1) {
        console.log("First Non-Repeating Character:", str[i]);
        break;
    }
}
}

//Q51. Remove All Spaces from a String
{
let str = "JavaScript is very easy";

console.log(str.replaceAll(" ", ""));
}

//Q52. Count the Number of Words

{
let str = "JavaScript is easy to learn";

let words = str.trim().split(/\s+/);

console.log("Total Words:", words.length);
}

//Q53. Find the Longest Word
{
let str = "I am learning JavaScript Programming";

let words = str.split(" ");
let longest = words[0];

for (let i = 1; i < words.length; i++) {
    if (words[i].length > longest.length) {
        longest = words[i];
    }
}

console.log("Longest Word:", longest);
console.log("Length:", longest.length);
}

//Q54. Find the Shortest Word
{
let str = "JavaScript is easy to learn";

let words = str.split(" ");
let shortest = words[0];

for (let i = 1; i < words.length; i++) {
    if (words[i].length < shortest.length) {
        shortest = words[i];
    }
}

console.log("Shortest Word:", shortest);
console.log("Length:", shortest.length);
}

//Q55. Check Whether Two Strings Are Anagrams
{
let str1 = "listen";
let str2 = "silent";

let a = str1.toLowerCase().split("").sort().join("");
let b = str2.toLowerCase().split("").sort().join("");

if (a === b) {
    console.log("Anagram");
} else {
    console.log("Not Anagram");
}
}


//Q56. Remove Duplicate Characters
{
let str = "programming";
let result = "";

for (let i = 0; i < str.length; i++) {
    if (!result.includes(str[i])) {
        result += str[i];
    }
}

console.log(result);
}


//Q57. Find the Most Repeated Character
{
let str = "programming";

let maxCount = 0;
let maxChar = "";

for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j < str.length; j++) {
        if (str[i] === str[j]) {
            count++;
        }
    }

    if (count > maxCount) {
        maxCount = count;
        maxChar = str[i];
    }
}

console.log("Most Repeated Character:", maxChar);
console.log("Frequency:", maxCount);
}


//Q58. Convert the First and Last Characters to Uppercase
{
let str = "javascript";

let first = str[0].toUpperCase();
let middle = str.slice(1, -1);
let last = str[str.length - 1].toUpperCase();

console.log(first + middle + last);
}

//Q59. Reverse Each Word in a Sentence
{
let str = "Hello World JavaScript";

let words = str.split(" ");
let result = [];

for (let i = 0; i < words.length; i++) {
    let reverse = "";

    for (let j = words[i].length - 1; j >= 0; j--) {
        reverse += words[i][j];
    }

    result.push(reverse);
}

console.log(result.join(" "));
}


//Q60. Find the Frequency of Every Character
{
let str = "JavaScript";
let frequency = {};

str = str.toLowerCase();

for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (ch === " ") {
        continue;
    }

    if (frequency[ch]) {
        frequency[ch]++;
    } else {
        frequency[ch] = 1;
    }
}

for (let key in frequency) {
    console.log(key + ": " + frequency[key]);
}
}