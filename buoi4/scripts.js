// mảng dữ liệu
const JSA51 = ["đức", "minh", "đình anh", "tùng", "quân", "giang"]
console.log(JSA51[3]);

console.log("before:", JSA51);

for (let index = 0; index < JSA51.length; index++) {
    console.log("Bạn " + index + " : " + JSA51[index]);
}

JSA51.push("thầy Vũ");
console.log("Push: ", JSA51);

const quan = JSA51.indexOf("quân");
console.log("Vị trí của Quân trong mảng là: ", quan);

JSA51.splice(4, 2);
console.log("Delete: ", JSA51);

const thayVu = {
    fullname: "Trần Đức Vũ",
    age: 99,
    gender: "male",
    isHandsome: true,
    id: undefined,
};

console.log(thayVu.fullname);
console.log(thayVu.age);

for (let key in thayVu) {
    console.log(key);
};

thayVu.id = "ABC123";
console.log("id: ", thayVu.id)