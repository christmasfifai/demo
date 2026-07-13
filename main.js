let dtb = Number(prompt("Nhập điểm trung bình:"));
if (dtb >= 9) {
  console.log("Học lực: Xuất sắc");
} else if (dtb >= 8) {
  console.log("Học lực: Giỏi");
} else if (dtb >= 7) {
  console.log("Học lực: Khá");
} else if (dtb >= 5) {
  console.log("Học lực: Trung bình");
} else {
  console.log("Học lực: Yếu");
}
