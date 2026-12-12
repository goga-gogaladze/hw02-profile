// profile.js - describes the information about the user/writer of the code
const firstName = ("Goga");
const birthYear = 2003;
const birthCity = ("Tbilisi");
let currentYear = 2026;
let sessionsDone = 3; // done before 07.12.2026
let isStudent = true;
// add your variables here

console.log(`Hi, I am ${firstName}.`)

sessionsDone = (sessionsDone + 1); // sessions done till 13.12.2026

console.log (`I was born in ${birthYear} in ${birthCity}.
I am: ${currentYear - birthYear} years old.
Student at ${isStudent ? "10X College" : "Not Student"}.
I have done ${sessionsDone} sessions till today.`);

console.log(`In this program I have used variables such as: typeof firstName - ${typeof firstName}, typeof birthYear - ${typeof birthYear}, typeof birthCity - ${typeof birthCity}, typeof currentYear - ${typeof currentYear}, typeof sessionsDone - ${typeof sessionsDone}, typeof isStudent - ${typeof isStudent}.`); // typeof .... layout was done show what it was checking and what was the outcome to