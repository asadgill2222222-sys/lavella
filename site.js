const menu = document.querySelector('#menu');
const trigger = document.querySelector('.toggle');
trigger.addEventListener('click', () => {
  menu.showModal();
  trigger.setAttribute('aria-expanded','true');
});
menu.querySelector('.dismiss').addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  trigger.setAttribute('aria-expanded','false');
  trigger.focus();
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const items = [...menu.querySelectorAll('a,button')];
  const first = items[0], last = items.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault(); last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault(); first.focus();
  }
});
const floating = document.querySelector('.float');
const hero = document.querySelector('.hero');
const contact = document.querySelector('.closing .primary');
function updateFloat() {
  const box = contact.getBoundingClientRect();
  const hide = hero.getBoundingClientRect().bottom > 0 || (box.top < innerHeight && box.bottom > 0);
  floating.inert = hide;
  floating.hidden = hide;
}
const observer = new IntersectionObserver(updateFloat);
observer.observe(hero);
observer.observe(contact);
updateFloat();
const milestones = new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.classList.toggle('in-view', entry.isIntersecting);
}, {rootMargin:'0px 0px -15% 0px'});
for (const step of document.querySelectorAll('.step')) milestones.observe(step);
