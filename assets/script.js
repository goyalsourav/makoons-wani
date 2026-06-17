const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

const revealItems = document.querySelectorAll('.to-reveal, .card, .program-card, .safety, .timeline-item');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

function buildWhatsappText(form) {
  const data = new FormData(form);
  return Array.from(data.entries())
    .filter(([, value]) => String(value).trim())
    .map(([key, value]) => `${key}: ${value}`)
    .join('%0A');
}

document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const base = 'https://wa.me/918390809060?text=';
    const intro = 'Admission enquiry for Makoons Wani%0A';
    window.open(base + intro + buildWhatsappText(form), '_blank');
  });
});


const defaultAnnouncements = [
  {
    type: 'Admission',
    date: '2026-06-20',
    title: 'Admissions Open 2026–27',
    description: 'Admission enquiries, counselling and campus visit slots are now open for Toddlers Club, Play Group, Nursery, KG and Daycare.'
  },
  {
    type: 'Event',
    date: '2026-06-28',
    title: 'Parent Orientation Day',
    description: 'Meet the admission team, understand classroom routines, safety practices, program fitment and parent communication flow.'
  },
  {
    type: 'Activity',
    date: '2026-07-05',
    title: 'Colour & Craft Fun Friday',
    description: 'A playful activity day with colours, craft, music, storytelling and group interaction for little learners.'
  }
];

function getAnnouncements() {
  try {
    const saved = JSON.parse(localStorage.getItem('makoonsAnnouncements') || '[]');
    return Array.isArray(saved) && saved.length ? saved : defaultAnnouncements;
  } catch (error) {
    return defaultAnnouncements;
  }
}


function formatAnnouncementDate(value) {
  if (!value) return 'Upcoming';
  const date = new Date(value + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function renderHeroNotice() {
  const board = document.querySelector('[data-announcement-board]');
  if (!board) return;
  const items = getAnnouncements();
  const featured = items[0] || defaultAnnouncements[0];
  const title = board.querySelector('[data-featured-title]');
  const desc = board.querySelector('[data-featured-desc]');
  const updated = board.querySelector('[data-announcement-updated]');
  const list = board.querySelector('[data-announcement-list]');
  if (title) title.textContent = featured.title;
  if (desc) desc.textContent = featured.description;
  if (updated) updated.textContent = formatAnnouncementDate(featured.date);
  if (list) {
    list.innerHTML = items.slice(1, 3).map((item) => `
      <div class="mini-news">
        <strong>${item.type}</strong>
        <span>${item.title}</span>
      </div>
    `).join('');
  }
}

function renderNewsList() {
  const list = document.querySelector('[data-news-list]');
  if (!list) return;
  const items = getAnnouncements();
  list.innerHTML = items.length ? items.map((item) => `
    <article class="news-card">
      <div class="news-meta"><span class="news-type">${item.type}</span><span class="news-date">${formatAnnouncementDate(item.date)}</span></div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `).join('') : '<div class="empty-news">No updates published yet.</div>';
}


renderHeroNotice();
renderNewsList();


const activitySlider = document.querySelector('[data-activity-slider]');
if (activitySlider) {
  const slides = Array.from(activitySlider.querySelectorAll('.activity-slide'));
  const dots = Array.from(activitySlider.querySelectorAll('.slider-dot'));
  let activeIndex = 0;
  let sliderTimer;

  const setSlide = (index) => {
    activeIndex = index;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  };

  const startSlider = () => {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      setSlide(nextIndex);
    }, 4200);
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      setSlide(index);
      startSlider();
    });
  });

  setSlide(0);
  startSlider();
}
