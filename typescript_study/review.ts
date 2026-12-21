function getAverage(num1: number, num2: number): number {
  return (num1 + num2) / 2;
}

console.log(getAverage(10, 20));

interface Student {
  name: string;
  age: number;
  subjects: string[];
  isGraduated: boolean;
  email?: string;
}

const student: Student = {
  name: "Kim",
  age: 18,
  subjects: ["수학", "영어"],
  isGraduated: false,
};

function printStudent(student: Student) {
  console.log(student.name);
  console.log(student.age);
}

printStudent(student);

function formatValue(value: string | number): string | number {
  if (typeof value === "number") {
    return value * 2;
  } else {
    return value.toUpperCase();
  }
}

console.log(formatValue(10)); // 20
console.log(formatValue("hello")); // HELLO
console.log(formatValue(25)); // 50
console.log(formatValue("react")); // REACT

// formatValue(true); // 타입 오류

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = getFirstElement([10, 20, 30]);
const str = getFirstElement(["React", "TypeScript"]);
const bool = getFirstElement([true, false]);
const empty = getFirstElement<number>([]);

console.log(num); // 10
console.log(str); // React
console.log(bool); // true
console.log(empty); // undefined
