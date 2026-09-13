const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const updateActiveNav = () => {
  const scrollPosition = window.scrollY + 180;
  let currentId = 'home';
  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) currentId = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`));
};
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const solutions = {
  data: {
    number: '01',
    title: 'Data security',
    description: 'Protection strategies for sensitive organizational information, designed to support confident day-to-day operations.'
  },
  financial: {
    number: '02',
    title: 'Financial security',
    description: 'Security considerations for financial and transaction-related information, with a focus on reducing exposure.'
  },
  network: {
    number: '03',
    title: 'Network protection',
    description: 'A clearer view of connected systems, access controls, and the practical steps that make your network more resilient.'
  },
  application: {
    number: '04',
    title: 'Application security',
    description: 'Security considerations for websites and digital applications throughout planning, development, and improvement.'
  },
  project: {
    number: '05',
    title: 'Project security',
    description: 'Security planning that brings risk into the room early, before a new digital project reaches the people who depend on it.'
  },
  strategy: {
    number: '06',
    title: 'Business security strategy',
    description: 'A broader, prioritized approach to improving your cybersecurity posture as the organization grows and changes.'
  }
};

const solutionTabs = document.querySelectorAll('.solution-tab');
const solutionNumber = document.querySelector('#solution-number');
const solutionTitle = document.querySelector('#solution-title');
const solutionDescription = document.querySelector('#solution-description');
solutionTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const solution = solutions[tab.dataset.solution];
    solutionTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    solutionNumber.textContent = solution.number;
    solutionTitle.textContent = solution.title;
    solutionDescription.textContent = solution.description;
  });
});

const form = document.querySelector('#consultation-form');
const successMessage = document.querySelector('#form-success');
const requiredFields = [...form.querySelectorAll('[required]')];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (field) => {
  const wrapper = field.closest('.field');
  const error = wrapper.querySelector('.error-message');
  let message = '';
  if (!field.value.trim()) message = 'This field is required.';
  else if (field.type === 'email' && !emailPattern.test(field.value.trim())) message = 'Enter a valid email address.';
  wrapper.classList.toggle('invalid', Boolean(message));
  error.textContent = message;
  return !message;
};

requiredFields.forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.closest('.field').classList.contains('invalid')) validateField(field);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const valid = requiredFields.map(validateField).every(Boolean);
  if (!valid) {
    const firstInvalid = form.querySelector('.invalid input, .invalid select, .invalid textarea');
    firstInvalid?.focus();
    return;
  }
  successMessage.classList.add('visible');
  form.reset();
  requiredFields.forEach((field) => field.closest('.field').classList.remove('invalid'));
  form.querySelectorAll('.error-message').forEach((error) => { error.textContent = ''; });
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
