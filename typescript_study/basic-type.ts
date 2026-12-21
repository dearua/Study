let car: string = "bmw";

// car = 3;

let age: number = 30;
let isAdult: boolean = true;
let a1: number[] = [1, 2, 3];
let a2: Array<number> = [1, 2, 3];

let week1: string[] = ["mon", "tue", "wed"];
let week2: Array<string> = ["mon", "tue", "wed"];

// week1.push(1);

// 튜플 (Tuple)

let b: [string, number];

b = ["z", 1];
// b = [1, 'z']

b[0].toLowerCase();
// b[1].toLowerCase();

// void, never

function sayHello(): void {
  console.log("hello");
}

function showError(): never {
  throw new Error();
}

function infLoop(): never {
  while (true) {
    // do something..
  }
}

// enum

enum Os {
  Window = "win",
  Ios = "ios",
  Android = "and",
}

let myOs: Os;

myOs = Os.Window;

// null, undefined

let aa:null = null;
let bb:undefined = undefined
