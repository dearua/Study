// 접근 제한자(Access modifier) - public, private, protected
/*
pubLic - 자식 클래스, 클래스 인스턴스 모두 접근 가능
protected - 자식 클래스에서 접근 가능
private -해당 클래스 내부에서만 접근 가능
*/

class Car {
  readonly name: string = "car";
  color: string;
  static wheels = 4;
  constructor(color: string, name: string) {
    this.color = color;
    this.name = name;
  }
  start() {
    console.log("start");
    console.log(this.name);
    console.log(Car.wheels);
  }
}

class Bmw extends Car {
  constructor(color: string, name: string) {
    super(color, name);
  }
  showName() {
    console.log(this.name);
  }
}
const z4 = new Bmw("black", "zzzz4");
console.log(z4.name);
// z4.name = 'zzzz4'

// 추상 class
abstract class Cars {
  color: string;
  constructor(color: string) {
    this.color = color;
  }
  start() {
    console.log("start");
  }
  abstract doSomething(): void;
}

// const car = new Car("red")

class Bmws extends Cars {
  constructor(color: string) {
    super(color);
  }
  doSomething(){
      alert(3)
  }
}
const z5 = new Bmws("black");
