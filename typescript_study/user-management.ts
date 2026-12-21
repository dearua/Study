interface User {
  readonly id: number;
  name: string;
  age: number;
  role: "admin" | "user";
  email?: string;
}

const users: User[] = [
  { id: 1, name: "Kim", age: 18, role: "admin" },
  { id: 2, name: "Lee", age: 17, role: "user" },
  { id: 3, name: "Park", age: 19, role: "user" },
];

function getUserById(users: User[], id: number): User | undefined {
  return users.find((u) => u.id === id);
}

function getAdmins(users: User[]): User[] {
  return users.filter((u) => u.role === "admin");
}

function getAverageAge(users: User[]): number {
  if (users.length === 0) return 0;
  return users.reduce((acc, cur) => acc + cur.age, 0) / users.length;
}

function getLastElement<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}