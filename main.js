// ==========================================
// 1. PESTAÑAS DE FEATURES (TABS)
// ==========================================
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach(tab => {
  tab.addEventListener('click', onTabClick);
});

function onTabClick(e) {
  // Desactivar todos los estilos de tabs
  tabs.forEach(tab => {
    tab.children[0].classList.remove('border-softRed', 'text-veryDarkBlue');
    tab.children[0].classList.add('border-transparent', 'text-grayishBlue');
  });

  // Ocultar todos los paneles
  panels.forEach(panel => panel.classList.add('hidden'));
  panels.forEach(panel => panel.classList.remove('flex')); // Tailwind usa flex para layout

  // Activar el tab clickeado
  e.target.classList.remove('border-transparent', 'text-grayishBlue');
  e.target.classList.add('border-softRed', 'text-veryDarkBlue');

  // Mostrar el panel correspondiente (usando el data-target)
  const classString = e.target.getAttribute('data-target');
  document.getElementById('panels')
    .getElementsByClassName(classString)[0]
    .classList.remove('hidden');
  document.getElementById('panels')
    .getElementsByClassName(classString)[0]
    .classList.add('flex');
}

// ==========================================
// 2. MENÚ MÓVIL (HAMBURGUESA)
// ==========================================
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
const logo = document.getElementById('logo');

if (btn) {
    btn.addEventListener('click', () => {
      btn.classList.toggle('open');
      menu.classList.toggle('flex');
      menu.classList.toggle('hidden');
      
      // Opcional: Cambiar logo a blanco si el menú es oscuro
      if(menu.classList.contains('flex')){
         logo.setAttribute('src', './images/logo-bookmark-footer.svg'); // Versión blanca
         btn.innerHTML = `<img src="./images/icon-close.svg" alt="Close">`; // Icono cerrar
      } else {
         logo.setAttribute('src', './images/logo-bookmark.svg'); // Versión normal
         btn.innerHTML = `<img src="./images/icon-hamburger.svg" alt="Menu">`; // Icono hamburguesa
      }
    });
}

// ==========================================
// 3. VALIDACIÓN DE EMAIL
// ==========================================
const form = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email-input');
const errorMsg = document.getElementById('error-msg');
const errorIcon = document.getElementById('error-icon');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailValue = emailInput.value;

        if (validateEmail(emailValue)) {
            // Éxito
            form.submit();
            errorMsg.classList.add('hidden');
            emailInput.classList.remove('border-softRed', 'border-2');
        } else {
            // Error
            errorMsg.classList.remove('hidden');
            emailInput.classList.add('border-softRed', 'border-2', 'text-softRed');
            if(errorIcon) errorIcon.classList.remove('hidden');
        }
    });
}

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// ==========================================
// 4. ACORDEÓN (FAQ)
// ==========================================
const faqs = document.querySelectorAll('.faq-item');

faqs.forEach(faq => {
    faq.addEventListener('click', () => {
        const answer = faq.nextElementSibling;
        const arrow = faq.querySelector('svg');

        // Toggle respuesta
        answer.classList.toggle('hidden');
        
        // Rotar flecha
        arrow.classList.toggle('rotate-180');
        arrow.classList.toggle('text-softRed');
    });
});