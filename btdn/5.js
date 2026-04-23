let n;
while (true) {
    let input = prompt("Nhập vào một số nguyên dương n:");
    n = Number(input);
    if (input !== "" && input !== null && n > 0 && n % 1 === 0) {
        break;
    }

    console.log("nhập một số nguyên lớn hơn 0.");
}

let tongChan = 0;
let tongLe = 0;

for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
        tongChan += i;
    } else {
        tongLe += i;
    }
}

console.log("Tổng các số chẵn từ 1 đến " + n + " là: " + tongChan);
console.log("Tổng các số lẻ từ 1 đến " + n + " là: " + tongLe);