let hocSinh = [
    { ten: "An", tuoi: 15, lop: "10A1", },
    { ten: "Binh", tuoi: 16, lop: "11A2", },
    { ten: "Chau", tuoi: 15, lop: "10A1", },
];
hocSinh.push({ ten: "Dung", tuoi: 17, lop: "11A3" });
console.log(hocSinh);


hocSinh.splice(2, 3);
hocSinh.push({ ten: "Dung", tuoi: 17, lop: "11A3" });
