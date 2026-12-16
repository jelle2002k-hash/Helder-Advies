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
  window.matchMedia('(min-width: 1101px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const nameInput = contactForm.elements.namedItem('name');
  const inputs = document.getElementById('contact-inputs');
  const confirmation = document.getElementById('contact-confirmation');
  nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    nameInput.setCustomValidity(name ? '' : 'Vul uw naam in.');
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    document.getElementById('request-name').textContent = name;
    document.getElementById('request-email').textContent = String(data.get('email')).trim();
    document.getElementById('request-topic').textContent = String(data.get('topic'));
    document.getElementById('request-message').textContent = String(data.get('message') || '').trim() || 'Geen aanvullende vraag ingevuld.';
    inputs.hidden = true;
    confirmation.hidden = false;
    document.getElementById('confirmation-title').focus();
  });
  document.getElementById('edit-contact-request').addEventListener('click', () => {
    confirmation.hidden = true;
    inputs.hidden = false;
    nameInput.focus();
  });
  inputs.disabled = false;
}

// Native disclosure menus retain keyboard support and close on Escape/outside click.
const moreMenu = document.querySelector('.nav-more');
if (moreMenu) {
  document.addEventListener('click', event => { if (!moreMenu.contains(event.target)) moreMenu.open = false; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && moreMenu.open) { moreMenu.open = false; moreMenu.querySelector('summary').focus(); }
  });
}
// All legal phases stay visible without JS. On small screens they become compact disclosures.
if (window.matchMedia('(max-width: 640px)').matches) document.querySelectorAll('.legal-phase').forEach(phase => { phase.open = false; });

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
