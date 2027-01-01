const nav = document.querySelector('.chapters');
const tabs = Array.from(nav.querySelectorAll('a'));
const headings = tabs.map(a => document.getElementById(a.hash.slice(1)));
let current;

function updateChapter() {
  let active = tabs[0];
  const edge = nav.offsetHeight + 24;
  headings.forEach((heading, i) => {
    if (heading.getBoundingClientRect().top <= edge) active = tabs[i];
  });
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) {
    active = tabs.at(-1);
  }
  if (current === active) return;
  current?.removeAttribute('aria-current');
  active.setAttribute('aria-current', 'location');
  current = active;
  const left = active.offsetLeft;
  if (left < nav.scrollLeft || left + active.offsetWidth > nav.scrollLeft + nav.clientWidth) {
    nav.scrollLeft = left - (nav.clientWidth - active.offsetWidth) / 2;
  }
}

addEventListener('scroll', updateChapter, { passive: true });
addEventListener('resize', updateChapter);
addEventListener('load', updateChapter);
updateChapter();
