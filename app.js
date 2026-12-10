'use strict';

// Keep previously shared homepage section links useful after the move to pages.
const oldSections = {
  '#visie': 'onze-visie.html',
  '#expertise': 'expertise.html',
  '#werkwijze': 'werkwijze.html',
  '#over-ons': 'over-ons.html',
  '#contact': 'contact.html',
};
if ((window.location.pathname.endsWith('/') || window.location.pathname.endsWith('/index.html')) && oldSections[window.location.hash]) {
  window.location.replace(new URL(oldSections[window.location.hash], window.location.href).href);
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
function closeMenu() {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menu openen');
  mobileMenu.hidden = true;
}
if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Menu openen' : 'Menu sluiten');
    mobileMenu.hidden = expanded;
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      const hadFocus = mobileMenu.contains(document.activeElement);
      closeMenu();
      if (hadFocus) menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 641px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const nameInput = contactForm.elements.namedItem('name');
  nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    nameInput.setCustomValidity(name ? '' : 'Vul uw naam in.');
    if (!contactForm.reportValidity()) return;
    const email = String(data.get('email') || '').trim();
    const topic = String(data.get('topic') || 'Kennismaking');
    const message = String(data.get('message') || '').trim();
    const subject = 'Kennismaking Helder Advies — ' + topic;
    const body = 'Beste Helder Advies,\n\nIk maak graag kennis en wil meer weten over ' + topic.toLowerCase() + '.\n\n'
      + (message ? message + '\n\n' : '')
      + 'Mijn naam: ' + name + '\nMijn e-mailadres: ' + email + '\n\nMet vriendelijke groet,\n' + name;
    window.location.href = 'mailto:info@helderadvies.nl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const status = document.getElementById('form-status');
    status.textContent = 'Verstuur het concept vanuit uw e-mailprogramma. Verschijnt er geen concept? Stuur uw bericht naar info@helderadvies.nl.';
    status.hidden = false;
  });
  const inputs = document.getElementById('contact-inputs');
  if (inputs) inputs.disabled = false;
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
