// Demo B: load the title serif; the hero line in Daniel's own voice, printed whole (no typewriter).
document.head.insertAdjacentHTML('beforeend',
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap">');
const old = document.querySelector('.hero .tagline');
if (old) {
  const line = old.cloneNode(false); // main.js is still typing into the old node
  line.textContent = 'I build machine-learning systems and the software that puts them in front of people.';
  old.replaceWith(line);
}
