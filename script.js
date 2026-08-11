// ---------- Mobile nav toggle ----------
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if(toggle && links){
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
    });
  });
}

// ---------- Active nav link ----------
(function markActive(){
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')){
      a.classList.add('active');
    }
  });
})();

// ---------- Typed hero role rotator ----------
const typedEl = document.getElementById('typed');
if(typedEl){
  const roles = ["FULL STACK DEVELOPER", "REACT / REACT NATIVE", "NODE.JS + EXPRESS", "BUSINESS SYSTEMS \u2192 CODE"];
  let ri = 0, ci = 0, deleting = false;

  function tick(){
    const word = roles[ri];
    if(!deleting){
      ci++;
      typedEl.textContent = word.slice(0, ci);
      if(ci === word.length){
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      ci--;
      typedEl.textContent = word.slice(0, ci);
      if(ci === 0){
        deleting = false;
        ri = (ri + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 55);
  }
  tick();
}

// ---------- Contact form ----------
const form = document.getElementById('contact-form');
if(form){
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(!name || !email || !message){
      status.textContent = 'Please fill in every field.';
      status.style.color = '#e07b7b';
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:xjchabalala@gmail.com?subject=${subject}&body=${body}`;

    status.textContent = 'Opening your email client\u2026';
    status.style.color = 'var(--violet)';
    form.reset();
  });
}

// ---------- Footer year ----------
document.querySelectorAll('.year').forEach(el => {
  el.textContent = new Date().getFullYear();
});
