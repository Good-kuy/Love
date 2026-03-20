document.getElementById('yes-btn').addEventListener('click', function() {
  document.getElementById('btn').style.display = 'none';
  document.getElementById('successMsg').style.display = 'block';
});

let noCount = 0;
document.getElementById('no-btn').addEventListener('click', function() {
  noCount++;
  const btn = this;
  const btnW = btn.offsetWidth || 150;
  const btnH = btn.offsetHeight || 48;
  const x = Math.max(10, Math.random() * (window.innerWidth - btnW - 10));
  const y = Math.max(10, Math.random() * (window.innerHeight - btnH - 10));
  btn.style.position = 'fixed';
  btn.style.left = x + 'px';
  btn.style.top = y + 'px';
  btn.style.zIndex = '999';
  const texts = ['ไม่หายงอน 😤','อย่ามาง้อ! 😠','ไม่ยกโทษ! 😒','หนีอยู่นะ~ 🏃','จับไม่ได้หรอก 😝'];
  btn.textContent = texts[Math.min(noCount - 1, texts.length - 1)];
});