// ============================================
// Scroll-triggered fade-up animations
// ============================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { rootMargin: '-100px', threshold: 0 }
);

document.querySelectorAll('.fade-up').forEach((el) => {
  observer.observe(el);
});

// ============================================
// Copyright year
// ============================================
document.getElementById('copyright').textContent =
  `\u00A9 ${new Date().getFullYear()} Fusion. Built for nonprofits doing meaningful work.`;

// ============================================
// Contact form — Formspree submission via fetch
// ============================================
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const successDiv = document.getElementById('contact-success');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="flex items-center justify-center gap-2"><span class="spinner"></span> Sending...</span>';

  const data = new FormData(form);

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      form.classList.add('hidden');
      successDiv.classList.remove('hidden');
      successDiv.style.animation = 'fadeSlideUp 0.5s ease-out forwards';
    } else {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Start the Conversation';
      alert('Something went wrong. Please try again.');
    }
  } catch {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Start the Conversation';
    alert('Something went wrong. Please try again.');
  }
});

// ============================================
// WhatsApp button
// ============================================
document.getElementById('whatsapp-btn').addEventListener('click', () => {
  const name = form.querySelector('[name="name"]').value || '';
  const org = form.querySelector('[name="organization"]').value || '';
  const pain = form.querySelector('[name="pain_point"]').value || '';

  let message = `Hi! I'm ${name} from ${org}.`;
  if (pain) message += `\n\nWhat's breaking: ${pain}`;

  window.open(`https://wa.me/12149008100?text=${encodeURIComponent(message)}`, '_blank');
});
