function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const guests = document.getElementById('guests').value;
  const date = document.getElementById('date').value.replace('T', ' - ');
  const code = 'MTY-' + Math.floor(1000 + Math.random() * 9000);
  const box = document.getElementById('confirmBox');
  box.innerHTML = `<h3>تم تأكيد حجزك بنجاح! (#${code})</h3>
    <p>الاسم: ${name} | الهاتف: ${phone} | العدد: ${guests} أشخاص | الموعد: ${date}</p>
    <p>للاستفسار السريع: 07766902208 - 07862622679</p>`;
  box.classList.remove('hidden');
  this.reset();
});
