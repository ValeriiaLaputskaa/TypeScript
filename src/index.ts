const userName: string = "Валерія";
const userAge: number = 20;
const isStudent: boolean = true;

console.log("Ім'я:", userName);
console.log("Вік:", userAge);
console.log("Студент:", isStudent);

function greet(name: string, age: number, student: boolean): string {
    return `Привіт, мене звати ${name}, мені ${age} років. Статус студента: ${student}`;
}

console.log(greet(userName, userAge, isStudent));
