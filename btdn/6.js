let n;
while (true) {
    let input = prompt("Nhập vào một số nguyên dương n:");
    n = Number(input);
    if (input !== "" && input !== null && n > 0 && n % 1 === 0) {
        break;
    }

    console.log("nhập một số nguyên lớn hơn 0.");
}

for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    console.log(row);
}
