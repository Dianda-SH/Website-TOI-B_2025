window.addEventListener("scroll", () => {
  document.querySelectorAll(".card, .mode-box").forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if(pos < window.innerHeight - 50){
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".photo img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    modalTitle.textContent = img.dataset.title;
    modalDesc.textContent = img.dataset.desc;
  });
});

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if(e.target === modal) modal.style.display = "none";
};

function scrollMembers(direction){
  const container = document.querySelector(".member-grid");
  container.scrollBy({
    left: direction * 250,
    behavior: "smooth"
  });
}

const slider = document.querySelector('.member-grid');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => isDown = false);
slider.addEventListener('mouseup', () => isDown = false);

slider.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});
