"use strict";
//Робота з масивами даних
let professors = []; // a) Створення масивів
let classrooms = [];
let courses = [];
let schedule = [];
function addProfessor(professor) {
    professors.push(professor);
    console.log(`Professor ${professor.name} added.`);
} // b) Функція додавання професора
function addLesson(lesson) {
    const conflict = validateLesson(lesson);
    if (conflict === null) {
        schedule.push(lesson);
        console.log(`Lesson added successfully: ${lesson.id}`);
        return true;
    }
    else {
        console.error(`Failed to add lesson. Conflict type: ${conflict.type}`);
        return false;
    }
}
//Функції пошуку та фільтрації
function findAvailableClassrooms(timeSlot, dayOfWeek) {
    const occupiedClassrooms = schedule
        .filter(lesson => lesson.dayOfWeek === dayOfWeek && lesson.timeSlot === timeSlot)
        .map(lesson => lesson.classroomNumber);
    const available = classrooms
        .filter(room => !occupiedClassrooms.includes(room.number))
        .map(room => room.number);
    return available;
}
function getProfessorSchedule(professorId) {
    return schedule.filter(lesson => lesson.professorId === professorId);
} // b) Розклад конкретного професора
// b) Валідація заняття, перевірка чи зайнятий професор в цей час
function validateLesson(newLesson) {
    const professorConflict = schedule.find(lesson => lesson.professorId === newLesson.professorId &&
        lesson.dayOfWeek === newLesson.dayOfWeek &&
        lesson.timeSlot === newLesson.timeSlot);
    if (professorConflict) {
        return {
            type: "ProfessorConflict",
            lessonDetails: professorConflict
        };
    }
    // Перевірка: чи зайнята аудиторія в цей час
    const classroomConflict = schedule.find(lesson => lesson.classroomNumber === newLesson.classroomNumber &&
        lesson.dayOfWeek === newLesson.dayOfWeek &&
        lesson.timeSlot === newLesson.timeSlot);
    if (classroomConflict) {
        return {
            type: "ClassroomConflict",
            lessonDetails: classroomConflict
        };
    }
    return null;
}
// Аналіз та звіти 
//a) Відсоток використання аудиторії
function getClassroomUtilization(classroomNumber) {
    const totalSlotsPerWeek = 25; //5 днів на тиждень * 5 слотів на день
    const lessonsInClassroom = schedule.filter(lesson => lesson.classroomNumber === classroomNumber).length;
    if (lessonsInClassroom === 0)
        return 0;
    const percentage = (lessonsInClassroom / totalSlotsPerWeek) * 100;
    return parseFloat(percentage.toFixed(2));
}
function getMostPopularCourseType() {
    const typeCounts = {
        "Lecture": 0,
        "Seminar": 0,
        "Lab": 0,
        "Practice": 0
    }; // b) Найпопулярніший тип занять
    // підрахунок кількість кожного типу в розкладі
    schedule.forEach(lesson => {
        const course = courses.find(c => c.id === lesson.courseId);
        if (course) {
            typeCounts[course.type]++;
        }
    });
    // Знаходження типу з максимальною кількістю
    let maxCount = 0;
    let popularType = "Lecture";
    for (const type in typeCounts) {
        if (typeCounts[type] > maxCount) {
            maxCount = typeCounts[type];
            popularType = type;
        }
    }
    return popularType;
}
//Модифікація даних
// a) Зміна аудиторії
function reassignClassroom(lessonId, newClassroomNumber) {
    const lessonIndex = schedule.findIndex(l => l.id === lessonId);
    if (lessonIndex === -1) {
        console.error("Lesson not found");
        return false;
    }
    const lesson = schedule[lessonIndex];
    // Створення копії заняття з новою аудиторією для перевірки валідації, (...) копіює всі поля, які перезаписуємо classroomNumber
    const updatedLesson = Object.assign(Object.assign({}, lesson), { classroomNumber: newClassroomNumber });
    const isClassroomBusy = schedule.some(l => l.classroomNumber === newClassroomNumber &&
        l.dayOfWeek === lesson.dayOfWeek &&
        l.timeSlot === lesson.timeSlot &&
        l.id !== lessonId);
    if (isClassroomBusy) {
        console.error("New classroom is already busy at this time.");
        return false;
    }
    // Якщо все добре - зміна
    schedule[lessonIndex].classroomNumber = newClassroomNumber;
    console.log(`Lesson ${lessonId} reassigned to classroom ${newClassroomNumber}`);
    return true;
}
// b) Скасування заняття
function cancelLesson(lessonId) {
    const initialLength = schedule.length;
    schedule = schedule.filter(lesson => lesson.id !== lessonId);
    if (schedule.length < initialLength) {
        console.log(`Lesson ${lessonId} canceled.`);
    }
    else {
        console.error(`Lesson ${lessonId} not found.`);
    }
}
//Тест 
addProfessor({ id: 1, name: "Shevchenko", department: "Math" });
addProfessor({ id: 2, name: "Bondarenko", department: "Physics" });
classrooms.push({ number: "101", capacity: 30, hasProjector: true });
classrooms.push({ number: "102", capacity: 20, hasProjector: false });
courses.push({ id: 101, name: "Math Analysis", type: "Lecture" });
courses.push({ id: 102, name: "Physics Lab", type: "Lab" });
const lesson1 = {
    id: 1,
    courseId: 101,
    professorId: 1,
    classroomNumber: "101",
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00"
};
const lesson2 = {
    id: 2,
    courseId: 102,
    professorId: 2,
    classroomNumber: "101", // та сама аудиторія, той самий час для конфлікту
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00"
};
const lesson3 = {
    id: 3,
    courseId: 102,
    professorId: 2,
    classroomNumber: "102", // інша аудиторія
    dayOfWeek: "Monday",
    timeSlot: "10:15-11:45"
};
console.log("Adding Lessons");
addLesson(lesson1);
addLesson(lesson2);
addLesson(lesson3);
console.log("Searching");
console.log("Available classrooms on Mon 8:30:", findAvailableClassrooms("8:30-10:00", "Monday"));
console.log("Professor 1 Schedule:", getProfessorSchedule(1));
console.log("Analysis");
console.log("Utilization of Room 101:", getClassroomUtilization("101"), "%");
console.log("Most popular course type:", getMostPopularCourseType());
console.log("Modification");
reassignClassroom(1, "102");
cancelLesson(3);
