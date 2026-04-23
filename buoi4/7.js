let users = [
    { id: 1, tên: "Nguyễn Văn A" },
    { id: 2, tên: "Trần Thị B" }
];

users.push({ id: 3, tên: "Lê Văn C" });

const idToUpdate = 2;
let userToUpdate = users.find(u => u.id === idToUpdate);
if (userToUpdate) {
    userToUpdate.tên = "Trần Thị B (Đã cập nhật)";
}
const idToDelete = 1;
users = users.filter(u => u.id !== idToDelete);


const arrayOutput = document.getElementById('array-output');
arrayOutput.innerHTML = `<p>Danh sách user sau khi xử lý:</p><pre>${JSON.stringify(users, null, 2)}</pre>`;


let person = {
    tên: "Hoàng Anh",
    tuổi: 25,
    thànhPhố: "Hà Nội"
};

person.email = "hoanganh@example.com";

delete person.tuổi;

const objectOutput = document.getElementById('object-output');
objectOutput.innerHTML = `
    <p>Thông tin person sau khi chỉnh sửa:</p>
    <pre>${JSON.stringify(person, null, 2)}</pre>
`;

console.log("Mảng users:", users);
console.log("Đối tượng person:", person);