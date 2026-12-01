function multiplyValue (value: number, multiplier?: number) : number {
    if(multiplier === undefined) {
        return value * 2;
    }
    return value * multiplier;
}


function processInput(input : string | number | boolean): string | number{
    if(typeof input === "string") {
        return input.trim().toLowerCase();
    }

    if(typeof input === "number") {
        return input * 10;
    }

    if(input === true) {
        return "Active";
    }    

    return "Inactive";
}


function formatCoordinate (location: readonly [number, number, string]) : string {
    const [latitude, longitude, locationName] = location;

    return `Location: ${locationName} (${latitude}, ${longitude})`
}


function concatenateArrays <T>(...arrays: T[][]): T[] {
    const result: T[] = [];

    for(const array of arrays) {
        result.push(...array);
    }
    return result;
}


interface Course {
    title: string;
    students: number;
    isPublished: boolean;
}

function getPopularCourses (courses: Course[], minStudents: number): Course[] {
    const popularCourses: Course[] = [];

    for(const course of courses) {
        if(course.isPublished && course.students >= minStudents) {
            popularCourses.push(course);
        }
    }

    return popularCourses;

}


function pluckValues<T, K extends keyof T>(items: T[], key: K): T[K][] {
    return items.map(item => item[key]);
}


class Employee {
    constructor(
        protected name: string,
        private baseSalary: number,
    ) {}

    getDetails(): string {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
    }
}

class Manager extends Employee {
    constructor(
        name: string,
        baseSalary: number,
        private department: string,
    ){
        super(name, baseSalary);
    }

    getRoleInfo(): string {
        return `Manager of ${this.department}: ${this.name}`;
    }
}


async function validateAgeAsync(age: number): Promise<string> {
    return new Promise((resolve, reject) => {
        if(age < 18) {
            reject(new Error("Access Denied: Must be 18 or older"));
            return;
        }
        setTimeout(() => {
            resolve("Access Granted");
        }, 1000); 
    });
}