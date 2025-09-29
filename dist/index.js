"use strict";
const userName = "Валерія";
const userAge = 20;
const isStudent = true;
console.log("Ім'я:", userName);
console.log("Вік:", userAge);
console.log("Студент:", isStudent);
function greet(name, age, student) {
    return `Привіт, мене звати ${name}, мені ${age} років. Статус студента: ${student}`;
}
console.log(greet(userName, userAge, isStudent));
