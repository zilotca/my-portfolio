let text = "Học lập trình JavaScript";
let concatenated = text + " rất thú vị!";
let sub = text.substring(15);
let textLength = text.length;
console.log("Chuỗi gốc:", text);
console.log("Nối chuỗi:", concatenated);
console.log("Cắt chuỗi:", sub);
console.log("Độ dài chuỗi:", textLength);

let userInput = prompt("Mời bạn nhập một câu bất kỳ:");
if (userInput) {
    console.log("Chuỗi in hoa:", userInput.toUpperCase());
}

let userName = "Nguyễn Văn A";
let userAge = 20;
let message = `Tên bạn là ${userName} và bạn ${userAge} tuổi.`;

console.log(message);

let userSentence = prompt("Nhập một câu để đếm ký tự:");
if (userSentence !== null) {
    let sentenceLength = userSentence.length;
    console.log(`Câu bạn vừa nhập: "${userSentence}"`);
    console.log(`Số ký tự trong câu là: ${sentenceLength}`);

    alert(`Độ dài của câu là: ${sentenceLength} ký tự.`);
}