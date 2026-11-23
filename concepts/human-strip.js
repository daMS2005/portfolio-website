// Demo A: each flagship's stat tiles become one plain sentence at the end of its description; middots in meta lines become commas.
const FACTS = [
  'Two training stages, mixture-of-experts routing, and Triton kernels up to 2.4× faster than torch.compile.',
  'Tested on fMRI from 59 listeners, across 200 brain parcels and six SAE systems.',
  'Twenty-eight stages in five departments, with two review gates.',
];
document.querySelectorAll('#research .flagship-lede').forEach((p, i) => {
  if (FACTS[i]) p.append(` ${FACTS[i]}`);
});
document.querySelectorAll('.work-type, #research .flagship-meta span:last-child').forEach((n) => {
  n.textContent = n.textContent.replace(/\s*·\s*/g, ', ');
});
