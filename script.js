function nextPage(num) {
  document.querySelectorAll('.container').forEach(div => {
    div.classList.add('hidden');
  });
  document.getElementById('page' + num).classList.remove('hidden');
}

function nope() {
  nextPage(2);
}
let escapeCount = 0;
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    if (escapeCount < 3) {
      const x = Math.random() * 200 - 100;
      const y = Math.random() * 200 - 100;
      noBtn.style.transform = `translate(${x}px, ${y}px)`;
      escapeCount++;
    }
  });

  noBtn.addEventListener("click", () => {
    nextPage(2); // scolding page
  });
}