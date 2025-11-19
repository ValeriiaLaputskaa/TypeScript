//Визначення базових типів
type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";// a) Type alias для днів тижня
type TimeSlot = "8:30-10:00" | "10:15-11:45" | "12:15-13:45" | "14:00-15:30" | "15:45-17:15";// b) Union type для часових слотів
type CourseType = "Lecture" | "Seminar" | "Lab" | "Practice";// c) Type alias для типів занять


//Створення основних структур
type Professor = {
    id: number;
    name: string;
    department: string;
};// a) Type alias Professor

type Classroom = {
    number: string;
    capacity: number;
    hasProjector: boolean;
};// b) Type alias Classroom

type Course = {
    id: number;
    name: string;
    type: CourseType;
};// c) Type alias Course

type Lesson = {
    id: number; 
    courseId: number;
    professorId: number;
    classroomNumber: string;
    dayOfWeek: DayOfWeek;
    timeSlot: TimeSlot;
};// d) Type alias Lesson + додала id, тому що воно потрібне для функцій reassignClassroom та cancelLesson


//Робота з масивами даних
let professors: Professor[] = []; // a) Створення масивів
let classrooms: Classroom[] = [];
let courses: Course[] = [];
let schedule: Lesson[] = [];

function addProfessor(professor: Professor): void {
    professors.push(professor);
    console.log(`Professor ${professor.name} added.`);
} // b) Функція додавання професора

function addLesson(lesson: Lesson): boolean {// c) Функція додавання заняття
    const conflict = validateLesson(lesson);
    
    if (conflict === null) {
        schedule.push(lesson);
        console.log(`Lesson added successfully: ${lesson.id}`);
        return true;
    } else {
        console.error(`Failed to add lesson. Conflict type: ${conflict.type}`);
        return false;
    }
}


//Функції пошуку та фільтрації
function findAvailableClassrooms(timeSlot: TimeSlot, dayOfWeek: DayOfWeek): string[] { // a) Пошук вільних аудиторій, фільтрація списку всіх аудиторій, включаючи зайняті
    const occupiedClassrooms = schedule
        .filter(lesson => lesson.dayOfWeek === dayOfWeek && lesson.timeSlot === timeSlot)
        .map(lesson => lesson.classroomNumber);

    const available = classrooms
        .filter(room => !occupiedClassrooms.includes(room.number))
        .map(room => room.number);

    return available;
}


function getProfessorSchedule(professorId: number): Lesson[] {
    return schedule.filter(lesson => lesson.professorId === professorId);
}// b) Розклад конкретного професора


//Обробка конфліктів та валідація
type ScheduleConflict = {
    type: "ProfessorConflict" | "ClassroomConflict";
    lessonDetails: Lesson;
}; // a) Тип для конфлікту

// b) Валідація заняття, перевірка чи зайнятий професор в цей час
function validateLesson(newLesson: Lesson): ScheduleConflict | null {
    const professorConflict = schedule.find(lesson => 
        lesson.professorId === newLesson.professorId &&
        lesson.dayOfWeek === newLesson.dayOfWeek &&
        lesson.timeSlot === newLesson.timeSlot
    );

    if (professorConflict) {
        return {
            type: "ProfessorConflict",
            lessonDetails: professorConflict
        };
    }

    // Перевірка: чи зайнята аудиторія в цей час
    const classroomConflict = schedule.find(lesson => 
        lesson.classroomNumber === newLesson.classroomNumber &&
        lesson.dayOfWeek === newLesson.dayOfWeek &&
        lesson.timeSlot === newLesson.timeSlot
    );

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
function getClassroomUtilization(classroomNumber: string): number {
    const totalSlotsPerWeek = 25; //5 днів на тиждень * 5 слотів на день
    
    const lessonsInClassroom = schedule.filter(lesson => lesson.classroomNumber === classroomNumber).length;
    
    if (lessonsInClassroom === 0) return 0;

    const percentage = (lessonsInClassroom / totalSlotsPerWeek) * 100;
    return parseFloat(percentage.toFixed(2)); 
}

function getMostPopularCourseType(): CourseType {
    const typeCounts: { [key: string]: number } = {
        "Lecture": 0,
        "Seminar": 0,
        "Lab": 0,
        "Practice": 0
    };// b) Найпопулярніший тип занять

    // підрахунок кількість кожного типу в розкладі
    schedule.forEach(lesson => {
        const course = courses.find(c => c.id === lesson.courseId);
        if (course) {
            typeCounts[course.type]++;
        }
    });

    // Знаходження типу з максимальною кількістю
    let maxCount = 0;
    let popularType: CourseType = "Lecture";

    for (const type in typeCounts) {
        if (typeCounts[type] > maxCount) {
            maxCount = typeCounts[type];
            popularType = type as CourseType; 
        }
    }

    return popularType;
}


//Модифікація даних

// a) Зміна аудиторії
function reassignClassroom(lessonId: number, newClassroomNumber: string): boolean {
    const lessonIndex = schedule.findIndex(l => l.id === lessonId);
    
    if (lessonIndex === -1) {
        console.error("Lesson not found");
        return false;
    }

    const lesson = schedule[lessonIndex];

    // Створення копії заняття з новою аудиторією для перевірки валідації, (...) копіює всі поля, які перезаписуємо classroomNumber
    const updatedLesson: Lesson = { ...lesson, classroomNumber: newClassroomNumber };
    
    const isClassroomBusy = schedule.some(l => 
        l.classroomNumber === newClassroomNumber && 
        l.dayOfWeek === lesson.dayOfWeek && 
        l.timeSlot === lesson.timeSlot &&
        l.id !== lessonId
    );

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
function cancelLesson(lessonId: number): void {
    const initialLength = schedule.length;
    schedule = schedule.filter(lesson => lesson.id !== lessonId);
    
    if (schedule.length < initialLength) {
        console.log(`Lesson ${lessonId} canceled.`);
    } else {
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

const lesson1: Lesson = {
    id: 1,
    courseId: 101,
    professorId: 1,
    classroomNumber: "101",
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00"
};

const lesson2: Lesson = {
    id: 2,
    courseId: 102,
    professorId: 2,
    classroomNumber: "101", // та сама аудиторія, той самий час для конфлікту
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00"
};

const lesson3: Lesson = {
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