//1. Enums

enum StudentStatus {
    Active = "Active",
    Academic_Leave = "Academic_Leave",
    Graduated = "Graduated",
    Expelled = "Expelled"
}

enum CourseType {
    Mandatory = "Mandatory",
    Optional = "Optional",
    Special = "Special"
}

enum Semester {
    First = "First",
    Second = "Second"
}

enum Grade {
    Excellent = 5,
    Good = 4,
    Satisfactory = 3,
    Unsatisfactory = 2
}

enum Faculty {
    Computer_Science = "Computer_Science",
    Economics = "Economics",
    Law = "Law",
    Engineering = "Engineering"
}

//Interfaces

interface Student {
    id: number;
    fullName: string;
    faculty: Faculty;
    year: number;
    status: StudentStatus;
    enrollmentDate: Date;
    groupNumber: string;
}

interface Course {
    id: number;
    name: string;
    type: CourseType;
    credits: number;
    semester: Semester;
    faculty: Faculty;
    maxStudents: number;
}

// Перейменування інтерфейсу, щоб не було конфлікту з Enum Grade
interface CourseGrade {
    studentId: number;
    courseId: number;
    grade: Grade;
    date: Date;
    semester: Semester;
}

//3. Клас UniversityManagementSystem
class UniversityManagementSystem {
    private students: Student[] = [];
    private courses: Course[] = [];
    private grades: CourseGrade[] = [];
    
    private registrations: { studentId: number; courseId: number }[] = [];//масив для збереження реєстрацій (хто на якому курсі)

    private currentStudentId = 1;
    private currentCourseId = 1;

    // Метод для додавання курсу
    public addCourse(courseData: Omit<Course, "id">): Course {
        const newCourse: Course = { ...courseData, id: this.currentCourseId++ };
        this.courses.push(newCourse);
        console.log(`Курс "${newCourse.name}" створено.`);
        return newCourse;
    }

    //Зарахування студента
    public enrollStudent(studentData: Omit<Student, "id">): Student {
        const newStudent: Student = { ...studentData, id: this.currentStudentId++ };
        this.students.push(newStudent);
        console.log(`Студента ${newStudent.fullName} зараховано.`);
        return newStudent;
    }

    // Реєстрація на курс
    public registerForCourse(studentId: number, courseId: number): void {
        const student = this.students.find(s => s.id === studentId);
        const course = this.courses.find(c => c.id === courseId);

        if (!student || !course) {
            console.error("Помилка реєстрації: Студента або курс не знайдено.");
            return;
        }

        // Валідація: чи відповідає факультет
        if (student.faculty !== course.faculty) {
            console.error(`Помилка: Студент факультету ${student.faculty} не може реєструватися на курс факультету ${course.faculty}.`);
            return;
        }

        // Валідація: кількість студентів
        const currentRegistrations = this.registrations.filter(r => r.courseId === courseId).length;
        if (currentRegistrations >= course.maxStudents) {
            console.error("Помилка: Курс переповнений.");
            return;
        }

        // Валідація: чи вже зареєстрований
        const alreadyRegistered = this.registrations.some(r => r.studentId === studentId && r.courseId === courseId);
        if (alreadyRegistered) {
            console.error("Помилка: Студент вже зареєстрований на цей курс.");
            return;
        }

        this.registrations.push({ studentId, courseId });
        console.log(`Студент ${student.fullName} успішно зареєстрований на курс "${course.name}".`);
    }

    //Виставлення оцінки
    public setGrade(studentId: number, courseId: number, grade: Grade): void {
        // Перевіркачи зареєстрований студент на курс
        const isRegistered = this.registrations.some(r => r.studentId === studentId && r.courseId === courseId);
        
        if (!isRegistered) {
            console.error(`Помилка виставлення оцінки: Студент ${studentId} не зареєстрований на курс ${courseId}.`);
            return;
        }

        const course = this.courses.find(c => c.id === courseId);
        if (!course) return;

        const newGrade: CourseGrade = {
            studentId,
            courseId,
            grade,
            date: new Date(),
            semester: course.semester
        };

        this.grades.push(newGrade);
        console.log(`Оцінка ${grade} виставлена студенту ${studentId} за курс ${courseId}.`);
    }

    //Оновлення статусу студента
    public updateStudentStatus(studentId: number, newStatus: StudentStatus): void {
        const student = this.students.find(s => s.id === studentId);
        
        if (!student) {
            console.error("Студента не знайдено.");
            return;
        }

        // Валідація
        if (student.status === StudentStatus.Expelled && newStatus === StudentStatus.Active) {
            console.error("Помилка, не можна активувати відрахованого студента напряму.");
            return;
        }

        student.status = newStatus;
        console.log(`Статус студента ${student.fullName} оновлено на ${newStatus}.`);
    }

    // Отримання студентів за факультетом
    public getStudentsByFaculty(faculty: Faculty): Student[] {
        return this.students.filter(s => s.faculty === faculty);
    }

    //Отримання оцінок студента
    public getStudentGrades(studentId: number): CourseGrade[] {
        return this.grades.filter(g => g.studentId === studentId);
    }

    //Отримання доступних курсів
    public getAvailableCourses(faculty: Faculty, semester: Semester): Course[] {
        return this.courses.filter(c => c.faculty === faculty && c.semester === semester);
    }

    // Середній бал студента
    public calculateAverageGrade(studentId: number): number {
        const studentGrades = this.getStudentGrades(studentId);
        
        if (studentGrades.length === 0) return 0;

        const sum = studentGrades.reduce((acc, curr) => acc + curr.grade, 0);
        return parseFloat((sum / studentGrades.length).toFixed(2));
    }

    // Додатково: Список відмінників по факультету
    public getExcellentStudents(faculty: Faculty): Student[] {
        const studentsOnFaculty = this.getStudentsByFaculty(faculty);
        
        return studentsOnFaculty.filter(student => {
            const avg = this.calculateAverageGrade(student.id);
            // Вважаємо відмінником, якщо середній бал 5 (або можна >= 4.5)
            return avg === 5;
        });
    }
}

const university = new UniversityManagementSystem();

console.log("Створення курсів");
const mathCourse = university.addCourse({
    name: "Вища математика",
    type: CourseType.Mandatory,
    credits: 5,
    semester: Semester.First,
    faculty: Faculty.Computer_Science,
    maxStudents: 30
});

const historyCourse = university.addCourse({
    name: "Історія України",
    type: CourseType.Optional,
    credits: 3,
    semester: Semester.First,
    faculty: Faculty.Law, // Інший факультет
    maxStudents: 50
});

console.log("\nЗарахування студентів");
const student1 = university.enrollStudent({
    fullName: "Тарас Шевченко",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: "CS-101"
});

const student2 = university.enrollStudent({
    fullName: "Олена Власенко",
    faculty: Faculty.Computer_Science,
    year: 1,
    status: StudentStatus.Active,
    enrollmentDate: new Date(),
    groupNumber: "CS-101"
});

console.log("\nРеєстрація на курси");
// Успішна реєстрація
university.registerForCourse(student1.id, mathCourse.id);
// Помилка (не той факультет)
university.registerForCourse(student1.id, historyCourse.id);

console.log("\nВиставлення оцінок");
// Успішно
university.setGrade(student1.id, mathCourse.id, Grade.Excellent);
// Помилка (студент 2 не зареєстрований)
university.setGrade(student2.id, mathCourse.id, Grade.Good);

console.log("\nРозрахунки та звіти");
console.log(`Середній бал студента ${student1.fullName}:`, university.calculateAverageGrade(student1.id));
console.log(`Студенти CS факультету:`, university.getStudentsByFaculty(Faculty.Computer_Science).map(s => s.fullName));

console.log("\nЗміна статусу");
university.updateStudentStatus(student1.id, StudentStatus.Academic_Leave);