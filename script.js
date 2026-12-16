"use strict";

// دالة التنقل بين الصفحات
function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  for (let i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }

  const targetPage = document.getElementById(pageId);
  targetPage.classList.add("active");

  const buttons = document.querySelectorAll(".nav-btn");
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute("data-page") === pageId) {
      buttons[i].classList.add("active");
    } else {
      buttons[i].classList.remove("active");
    }
  }

  window.scrollTo(0, 0);
  console.log("تم الانتقال إلى الصفحة: " + pageId);
}

// معالجة نموذج الحجز بشكل آمن (تجنب ثغرة XSS)
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const guests = document.getElementById("guests").value;
  const seating = document.getElementById("seating").value;
  const date = document.getElementById("date").value.replace("T", " - ");
  const code = "MTY-" + Math.floor(1000 + Math.random() * 9000);

  const confirmBox = document.getElementById("confirmBox");
  const confirmTitle = document.getElementById("confirmTitle");
  const confirmDetails = document.getElementById("confirmDetails");
  const confirmContact = document.getElementById("confirmContact");

  // استخدام textContent بدل innerHTML للحماية من XSS
  confirmTitle.textContent = "تم تأكيد حجزك بنجاح! (#" + code + ")";
  confirmDetails.textContent =
    "الاسم: " + name +
    " | الهاتف: " + phone +
    " | العدد: " + guests + " أشخاص" +
    " | " + seating +
    " | الموعد: " + date;
  confirmContact.textContent = "للاستفسار السريع: 07766902208 - 07862622679";

  confirmBox.classList.remove("hidden");
  console.log("حجز جديد تم تسجيله برقم: " + code);
  bookingForm.reset();
});
