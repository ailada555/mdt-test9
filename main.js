let count = 0;

window.onload = function() {
  // เมื่อโหลดหน้าเว็บ ให้แสดงข้อความที่ id top
  document.getElementById("top").innerHTML = "Welcome to the Forum";
};

function postFunction() {
  const message = document.getElementById("message").value.trim();

  if (message === "") {
    alert("กรุณาพิมพ์ข้อความก่อนโพสต์!");
    return;
  }

  count++;

  if (count === 1) {
    document.getElementById("topic").innerText = message;
  } else if (count === 2) {
    document.getElementById("reply1").innerText = message;
  } else if (count === 3) {
    document.getElementById("reply2").innerText = message;
  } else {
    alert("คุณโพสต์ครบแล้ว (3 ครั้ง)");
  }

  // ล้างกล่องข้อความหลังโพสต์
  document.getElementById("message").value = "";
}

function clearFunction() {
  document.getElementById("topic").innerText = "";
  document.getElementById("reply1").innerText = "";
  document.getElementById("reply2").innerText = "";
  document.getElementById("message").value = "";
  count = 0;
}