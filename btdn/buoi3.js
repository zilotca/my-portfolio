console.log("======= Buoi 3 =======")

//toan tu so hocj
const a = 6;
const b = 8;

console.log("a + b =", a + b)
console.log("a - b =", a - b)
console.log("a * b =", a * b)
console.log("a / b =", a / b)
console.log("a % b =", a % b)

let c = 10;
c += 5;
console.log("c += 5:", c)

//toan tu so sanh
const so1 = 10;
const so2 = 20;
console.log(so1 === so2);
console.log(so1 !== so2);
console.log(so1 > so2);
console.log(so1 < so2);
console.log(so1 >= so2);
console.log(so1 <= so2);


const a1 = 10;
const b2 = "10";
console.log(a1 === b2); //so sanh gia tri va bo qua kieu du lieu
console.log(a1 == b2); //so sanh gia tri va kieu du lieu
console.log(a1 != b2);
console.log(a1 !== b2);

const quanInClass = true;
const giangInClass = false;
const isStart = quanInClass && giangInClass;
console.log("isStart: ", isStart) //toan tu and la &&


const ducInClass = false;
const isStart2 = quanInClass || giangInClass || ducInClass;
console.log("isStart: ", isStart2) //toan tu or la ||

const account = 'admin';

if (account === "admin") {
    console.log("welcome admin!");
}


const temp = 30;
if (temp > 25) {
    console.log("troi nong!");
} else {
    console.log("troi mat");
}
const score = 85;
if (score >= 90) {
    console.log("grade A");
} else if (score >= 80) {
    console.log("grade B");
} else if (score >= 70) {
    console.log("grade C");
} else {
    console.log("grade F");
}

let n = 9;
if (n % 2 === 0) {
    console.log("số chẵn");
} else {
    console.log("số lẻ");
}


for (let index = 1; index <= 50; index++) {
    console.log("số lần lặp thứ: ", index);
}

let index = 1;
while (index <= 50) {
    console.log("lần lặp while thứ: ", index);
    index++;
}