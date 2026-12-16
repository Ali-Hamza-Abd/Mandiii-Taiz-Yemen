"use strict";
function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  for (let i = 0; i < pages.length; i++) pages[i].classList.remove("active");
  document.getElementById(pageId).classList.add("active");
  const btns = document.querySelectorAll(".nav-btn");
  for (let i = 0; i < btns.length; i++) btns[i].classList.toggle("active", btns[i].dataset.page === pageId);
  window.scrollTo(0, 0);
}
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const guests = document.getElementById("guests").value;
  const seating = document.getElementById("seating").value;
  const date = document.getElementById("date").value.replace("T", " - ");
  const code = "MTY-" + Math.floor(1000 + Math.random() * 9000);
  document.getElementById("confirmTitle").textContent = "تم تأكيد حجزك بنجاح! (#" + code + ")";
  document.getElementById("confirmDetails").textContent = "الاسم: " + name + " | الهاتف: " + phone + " | العدد: " + guests + " | " + seating + " | الموعد: " + date;
  document.getElementById("confirmContact").textContent = "للاستفسار: 07766902208 - 07862622679";
  document.getElementById("confirmBox").classList.remove("hidden");
  console.log("حجز جديد برقم: " + code);
  this.reset();
});
