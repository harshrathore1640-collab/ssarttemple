'use strict';

const WHATSAPP = 'https://wa.me/916375755651';

/* 12 mandir designs — each photo used once across the whole site */
const temples = [
  { name: 'Backlit Om Panel Mandir', tag: 'BACKLIT DESIGN', group: 'backlit', img: 'assets/temple-04.jpg',
    desc: 'A tall mandir with a carved Om medallion on a backlit panel, slim side pillars and a raised marble plinth. Made to suit a niche or a dedicated puja room.' },
  { name: 'Classic Pillar Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-05.jpg',
    desc: 'A traditional temple model with carved pillars, a stepped plinth and warm lighting behind the deities. A familiar, temple-like silhouette.' },
  { name: 'Jaali Dome Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-06.jpg',
    desc: 'Carved jaali work, gold detailing and a domed top with warm LED lighting. Suited to a large puja room or a small shrine room.' },
  { name: 'Arched Niche Mandir', tag: 'BACKLIT DESIGN', group: 'backlit', img: 'assets/temple-07.jpg',
    desc: 'A slim, arched mandir with fluted sides and a lit niche, designed to sit against a wall without taking much depth.' },
  { name: 'Carved Gate Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-08.jpg',
    desc: 'An ornate temple gate design with fine floral carving and a domed crown — a statement piece for a home mandir room.' },
  { name: 'Round Jaali Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-09.jpg',
    desc: 'A white marble mandir built around a large circular jaali panel, with carved borders and a scalloped arch.' },
  { name: 'Tree of Life Mandir', tag: 'BACKLIT DESIGN', group: 'backlit', img: 'assets/temple-10.jpg',
    desc: 'A backlit tree-of-life panel set in an arched marble frame with inlay detailing on the base drawers.' },
  { name: 'Gold Trim Pillar Temple', tag: 'OPEN & PILLAR', group: 'open', img: 'assets/temple-11.jpg',
    desc: 'An open temple model with carved pillars, gold-trimmed arches and a stepped platform — sized for a bigger puja space.' },
  { name: 'Peacock Jaali Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-12.jpg',
    desc: 'A domed mandir with a peacock jaali back panel, carved brackets and a lit interior.' },
  { name: 'Compact Home Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-15.jpg',
    desc: 'A smaller, simpler carved mandir for a compact home puja corner, with a shelf base and a plain white marble finish.' },
  { name: 'Open Chhatri Mandir', tag: 'OPEN & PILLAR', group: 'open', img: 'assets/temple-17.jpg',
    desc: 'A chhatri-style temple with four open carved pillars and a domed roof, ideal where the deities are placed inside a larger room.' },
  { name: 'Scalloped Arch Mandir', tag: 'CLASSIC CARVED', group: 'classic', img: 'assets/temple-19.jpg',
    desc: 'A carved mandir with a scalloped arch opening, fluted columns and fine floral work across the base.' }
];

const grid = document.getElementById('templeGrid');
const modal = document.getElementById('modal');
let lastFocus = null;

function enquiry(name) {
  return WHATSAPP + '?text=' + encodeURIComponent(
    'Hello SS Art Temple, I am interested in the "' + name + '" mandir design. Please share the available sizes, marble grade, price and delivery details.'
  );
}

function render(filter) {
  const list = temples.filter(t => filter === 'all' || t.group === filter);
  grid.innerHTML = list.map(t => {
    const i = temples.indexOf(t);
    return '<button class="tile" type="button" data-open="' + i + '" aria-label="View ' + t.name + '">' +
      '<img src="' + t.img + '" alt="' + t.name + ' — carved white marble mandir" loading="lazy">' +
      '<span class="tile-cap"><small>' + t.tag + '</small><strong>' + t.name + '</strong></span></button>';
  }).join('');
}

const filters = [...document.querySelectorAll('.filter')];
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => { const on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
  render(btn.dataset.filter);
}));

function openModal(i) {
  const t = temples[i];
  if (!t) return;
  lastFocus = document.activeElement;
  document.getElementById('modalImg').src = t.img;
  document.getElementById('modalImg').alt = t.name + ' — carved marble mandir by SS Art Temple';
  document.getElementById('modalTag').textContent = t.tag;
  document.getElementById('modalTitle').textContent = t.name;
  document.getElementById('modalDesc').textContent = t.desc;
  document.getElementById('modalCta').href = enquiry(t.name);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.isConnected) lastFocus.focus();
}

grid.addEventListener('click', e => {
  const tile = e.target.closest('[data-open]');
  if (tile) openModal(Number(tile.dataset.open));
});
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.querySelector('[data-close]').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (!modal.hidden && e.key === 'Escape') closeModal(); });

/* enquiry form -> copy message, open WhatsApp */
document.getElementById('enquiryForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  const name = document.getElementById('name').value.trim();
  const city = document.getElementById('city').value.trim();
  const interest = document.getElementById('interest').value;
  const notes = document.getElementById('notes').value.trim();
  const message = 'Hello SS Art Temple, my name is ' + name +
    (city ? ' and I am in ' + city : '') +
    '. I am interested in: ' + interest + '. My requirement: ' + notes +
    '. Please share designs, sizes, price and delivery details.';
  const status = document.getElementById('formStatus');
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = 'Enquiry copied — paste it into the WhatsApp chat that opens.';
  } catch (_) {
    status.textContent = 'Copy the message from the prompt and paste it into WhatsApp.';
    window.prompt('Copy your enquiry message:', message);
  }
  window.open(WHATSAPP, '_blank', 'noopener,noreferrer');
});

/* nav + year */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

render('all');
