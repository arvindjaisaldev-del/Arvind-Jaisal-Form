/**
 * ============================================================
 * ARVIND JAISAL WEB SOLUTIONS — Main JavaScript
 * Author: Arvind Jaisal
 * Version: 1.0.0
 * ============================================================
 */

'use strict';

/* ===================== BUSINESS CONFIGURATION =====================
 * Update these values to customize the entire website
 * ============================================================ */
const CONFIG = {
  BUSINESS_NAME: 'Arvind Jaisal Web Solutions',
  PHONE: '+918573074117',
  WHATSAPP: '918573074117',
  EMAIL: 'arvindjaisal.dev@gmail.com',
  ADDRESS: 'Varanasi, Uttar Pradesh, India',
  SOCIAL_LINKS: {
    instagram: 'https://www.instagram.com/arvindjaisal?igsh=bzB3c2tzMDgzOHRx',
    facebook: 'https://www.facebook.com/share/1GD11MMg1v/',
    linkedin: 'https://www.linkedin.com/in/arvind-jaisal',
    twitter: 'https://twitter.com/arvindjaisal',
    threads: 'https://www.threads.com/@arvindjaisal',
  },
  WHATSAPP_MESSAGE: encodeURIComponent("Hi Arvind! I want to discuss a website project."),
};

/* ===================== DYNAMIC FORM FIELD DEFINITIONS ===================== */
const DYNAMIC_FIELDS = {
  hotel: {
    title: '🏨 Hotel Website Details',
    fields: [
      { id: 'hotelRooms', name: 'hotelRooms', label: 'Number of Rooms', type: 'number', placeholder: 'e.g. 25', required: false },
      { id: 'bookingRequired', name: 'bookingRequired', label: 'Booking System Required?', type: 'select', options: ['Yes - Online Booking Form', 'No - Just Inquiry Form', 'WhatsApp Booking'], required: false },
      { id: 'amenities', name: 'amenities', label: 'Key Amenities to Highlight', type: 'text', placeholder: 'e.g. Pool, Spa, Restaurant, Conference Hall', required: false },
      { id: 'targetGuests', name: 'targetGuests', label: 'Target Guest Type', type: 'select', options: ['Business Travelers', 'Leisure/Family', 'Both', 'Pilgrims/Tourists'], required: false },
    ],
  },
  restaurant: {
    title: '🍽️ Restaurant Website Details',
    fields: [
      { id: 'menuAvailable', name: 'menuAvailable', label: 'Menu Available?', type: 'select', options: ['Yes - I will provide the menu', 'Partial - Need help creating', 'No - Design menu from scratch'], required: false },
      { id: 'tableBooking', name: 'tableBooking', label: 'Table Booking Required?', type: 'select', options: ['Yes - Online Booking Form', 'Yes - WhatsApp Booking', 'No - Walk-in Only'], required: false },
      { id: 'cuisineType', name: 'cuisineType', label: 'Cuisine Type', type: 'text', placeholder: 'e.g. North Indian, Continental, Chinese', required: false },
      { id: 'deliveryService', name: 'deliveryService', label: 'Home Delivery Service?', type: 'select', options: ['Yes', 'No', 'Planning Soon'], required: false },
    ],
  },
  portfolio: {
    title: '🎨 Portfolio Website Details',
    fields: [
      { id: 'skills', name: 'skills', label: 'Your Key Skills', type: 'text', placeholder: 'e.g. Graphic Design, Photography, Web Dev', required: false },
      { id: 'resumeLink', name: 'resumeLink', label: 'Resume / CV Link', type: 'url', placeholder: 'https://drive.google.com/...', required: false },
      { id: 'portfolioType', name: 'portfolioType', label: 'Type of Work to Showcase', type: 'select', options: ['Design / Creative', 'Photography / Videography', 'Writing / Content', 'Development', 'Architecture / Interior', 'Other'], required: false },
      { id: 'projectCount', name: 'projectCount', label: 'Number of Projects to Show', type: 'number', placeholder: 'e.g. 10', required: false },
    ],
  },
  business: {
    title: '🏢 Business Website Details',
    fields: [
      { id: 'businessServices', name: 'businessServices', label: 'Services/Products Offered', type: 'text', placeholder: 'e.g. Plumbing, Electrical, AC Repair', required: false },
      { id: 'businessInfo', name: 'businessInfo', label: 'Unique Selling Points', type: 'text', placeholder: 'What makes your business special?', required: false },
      { id: 'targetAudience', name: 'targetAudience', label: 'Target Audience', type: 'text', placeholder: 'e.g. Homeowners, SMEs, Students', required: false },
      { id: 'existingSite', name: 'existingSite', label: 'Do You Have an Existing Website?', type: 'select', options: ['No - First Website', 'Yes - Need Redesign', 'Yes - Need Update'], required: false },
    ],
  },
  gym: {
    title: '💪 Gym Website Details',
    fields: [
      { id: 'gymCapacity', name: 'gymCapacity', label: 'Gym Capacity / Size', type: 'select', options: ['Small (< 1000 sq ft)', 'Medium (1000–3000 sq ft)', 'Large (3000+ sq ft)'], required: false },
      { id: 'membershipPlans', name: 'membershipPlans', label: 'Number of Membership Plans', type: 'number', placeholder: 'e.g. 3', required: false },
      { id: 'trainerProfiles', name: 'trainerProfiles', label: 'Show Trainer Profiles?', type: 'select', options: ['Yes', 'No'], required: false },
      { id: 'classSchedule', name: 'classSchedule', label: 'Class Schedule Required?', type: 'select', options: ['Yes', 'No', 'Not Sure'], required: false },
    ],
  },
  coaching: {
    title: '🎓 Coaching Website Details',
    fields: [
      { id: 'coachingType', name: 'coachingType', label: 'Type of Coaching', type: 'text', placeholder: 'e.g. Life Coaching, IIT-JEE, UPSC, Fitness', required: false },
      { id: 'courseCount', name: 'courseCount', label: 'Number of Courses/Programs', type: 'number', placeholder: 'e.g. 5', required: false },
      { id: 'onlineOffline', name: 'onlineOffline', label: 'Mode of Teaching', type: 'select', options: ['Online Only', 'Offline Only', 'Both Online & Offline'], required: false },
      { id: 'sessionBooking', name: 'sessionBooking', label: 'Session Booking Required?', type: 'select', options: ['Yes', 'No', 'WhatsApp Booking'], required: false },
    ],
  },
  salon: {
    title: '✂️ Salon Website Details',
    fields: [
      { id: 'salonType', name: 'salonType', label: 'Salon Type', type: 'select', options: ['Unisex Salon', 'Ladies Salon / Beauty Parlour', 'Gents Salon / Barbershop', 'Spa & Wellness'], required: false },
      { id: 'appointmentRequired', name: 'appointmentRequired', label: 'Appointment Booking Required?', type: 'select', options: ['Yes - Online Form', 'Yes - WhatsApp', 'No - Walk-in Only'], required: false },
      { id: 'serviceCount', name: 'serviceCount', label: 'Number of Services to List', type: 'number', placeholder: 'e.g. 15', required: false },
      { id: 'galleryImages', name: 'galleryImages', label: 'Before/After Gallery?', type: 'select', options: ['Yes', 'No', 'Maybe Later'], required: false },
    ],
  },
  other: {
    title: '⚡ Custom Website Details',
    fields: [
      { id: 'industryType', name: 'industryType', label: 'Your Industry / Niche', type: 'text', placeholder: 'e.g. Real Estate, NGO, Political, Education', required: false },
      { id: 'mainFeatures', name: 'mainFeatures', label: 'Key Features Needed', type: 'text', placeholder: 'e.g. Login System, Maps, Gallery, Blog', required: false },
      { id: 'existingBranding', name: 'existingBranding', label: 'Do You Have Brand Assets?', type: 'select', options: ['Yes - Logo, Colors, Fonts', 'Partial - Logo Only', 'No - Need Full Branding'], required: false },
      { id: 'urgencyLevel', name: 'urgencyLevel', label: 'Project Urgency', type: 'select', options: ['Urgent (< 1 Week)', 'Normal (1-3 Weeks)', 'Flexible'], required: false },
    ],
  },
};

/* ===================== UTILITY FUNCTIONS ===================== */

/**
 * Debounce function — limits how often a function runs
 */
function debounce(fn, delay = 100) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Throttle function — runs function at most once per interval
 */
function throttle(fn, limit = 100) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Check if element is in viewport
 */
function isInViewport(el, offset = 0.85) {
  const rect = el.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  return rect.top <= windowHeight * offset && rect.bottom >= 0;
}

/**
 * Show element with animation
 */
function show(el) {
  if (el) {
    el.style.display = '';
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
}

/**
 * Hide element
 */
function hide(el) {
  if (el) el.style.display = 'none';
}

/* ===================== NAVBAR ===================== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-link');

/** Handle navbar scroll state */
function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/** Toggle mobile menu */
function toggleMobileMenu() {
  const isOpen = mobileMenu.classList.toggle('active');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen.toString());
  mobileMenu.setAttribute('aria-hidden', (!isOpen).toString());
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

/** Close mobile menu */
function closeMobileMenu() {
  mobileMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/** Update active nav link based on scroll */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let currentSection = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

// Event Listeners
hamburger.addEventListener('click', toggleMobileMenu);

mobileLinks.forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (
    mobileMenu.classList.contains('active') &&
    !navbar.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
    closeMobileMenu();
  }
});

window.addEventListener('scroll', throttle(() => {
  handleNavbarScroll();
  updateActiveNavLink();
}, 50));

handleNavbarScroll(); // Run on load

/* ===================== SCROLL PROGRESS BAR ===================== */
const scrollProgress = document.getElementById('scroll-progress');

function updateScrollProgress() {
  const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  scrollProgress.style.width = `${Math.min(scrolled, 100)}%`;
}

window.addEventListener('scroll', throttle(updateScrollProgress, 16));

/* ===================== SCROLL ANIMATIONS ===================== */
const animateElements = document.querySelectorAll(
  '.animate-fade-up, .animate-fade-left, .animate-fade-right'
);

function handleScrollAnimations() {
  animateElements.forEach((el) => {
    if (!el.classList.contains('visible') && isInViewport(el)) {
      // Respect animation-delay if set
      const delay = el.style.animationDelay || '0s';
      const delayMs = parseFloat(delay) * 1000;
      setTimeout(() => {
        el.classList.add('visible');
      }, delayMs);
    }
  });
}

// Intersection Observer fallback
if ('IntersectionObserver' in window) {
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseFloat(el.style.animationDelay || '0') * 1000;
          setTimeout(() => {
            el.classList.add('visible');
          }, delay);
          animObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  animateElements.forEach((el) => animObserver.observe(el));
} else {
  // Fallback for older browsers
  window.addEventListener('scroll', throttle(handleScrollAnimations, 50));
  handleScrollAnimations();
}

/* ===================== COUNTER ANIMATION ===================== */
const statNums = document.querySelectorAll('.stat-num[data-count]');
let countersStarted = false;

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.round(current);
  }, 16);
}

function startCounters() {
  if (countersStarted) return;
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats && isInViewport(heroStats, 1)) {
    countersStarted = true;
    statNums.forEach((el) => animateCounter(el));
  }
}

window.addEventListener('scroll', throttle(startCounters, 100));
// Try immediately in case hero is already visible
setTimeout(startCounters, 500);

/* ===================== BACK TO TOP BUTTON ===================== */
const backToTopBtn = document.getElementById('backToTop');

function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', throttle(handleBackToTop, 100));

/* ===================== SMOOTH SCROLL FOR ANCHOR LINKS ===================== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = this.getAttribute('href');
    if (target === '#' || target === '#!') return;

    const targetEl = document.querySelector(target);
    if (!targetEl) return;

    e.preventDefault();
    closeMobileMenu();

    // Offset for sticky navbar
    const navbarHeight = navbar.offsetHeight;
    const elementPosition = targetEl.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - navbarHeight - 20;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  });
});

/* ===================== PORTFOLIO FILTER ===================== */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', function () {
    const filter = this.getAttribute('data-filter');

    // Update active state
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    this.classList.add('active');
    this.setAttribute('aria-pressed', 'true');

    // Filter cards with animation
    portfolioCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        requestAnimationFrame(() => {
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        });
      } else {
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => card.classList.add('hidden'), 300);
      }
    });
  });
});

/* ===================== FAQ ACCORDION ===================== */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');

    // Close all FAQs
    faqItems.forEach((i) => {
      i.classList.remove('active');
      const q = i.querySelector('.faq-question');
      const a = i.querySelector('.faq-answer');
      if (q) q.setAttribute('aria-expanded', 'false');
      if (a) a.setAttribute('aria-hidden', 'true');
    });

    // If it wasn't open, open it
    if (!isOpen) {
      item.classList.add('active');
      question.setAttribute('aria-expanded', 'true');
      answer.setAttribute('aria-hidden', 'false');
    }
  });
});

/* ===================== DYNAMIC FORM FIELDS ===================== */
const websiteTypeSelect = document.getElementById('websiteType');
const dynamicFieldsContainer = document.getElementById('dynamicFields');
const packageSelect = document.getElementById('package');

/** Generate dynamic fields HTML based on website type */
function generateDynamicFields(type) {
  const config = DYNAMIC_FIELDS[type];
  if (!config) {
    dynamicFieldsContainer.innerHTML = '';
    return;
  }

  let html = `<div class="dynamic-fields-title">
    <i class="fas fa-sliders-h"></i>
    ${config.title}
  </div>
  <div class="dynamic-fields-inner">`;

  config.fields.forEach((field) => {
    html += `<div class="form-group">
      <label for="${field.id}" class="form-label">
        <i class="fas fa-angle-right"></i> ${field.label}
        ${field.required ? '<span class="required">*</span>' : ''}
      </label>`;

    if (field.type === 'select') {
      html += `<select id="${field.id}" name="${field.id}" class="form-control" ${field.required ? 'required aria-required="true"' : ''}>
        <option value="" disabled selected>— Select —</option>`;
      field.options.forEach((opt) => {
        html += `<option value="${opt}">${opt}</option>`;
      });
      html += `</select>`;
    } else {
      html += `<input
        type="${field.type}"
        id="${field.id}"
        name="${field.id}"
        class="form-control"
        placeholder="${field.placeholder || ''}"
        ${field.required ? 'required aria-required="true"' : ''}
      />`;
    }

    if (field.required) {
      html += `<span class="form-error" role="alert" aria-live="polite"></span>`;
    }

    html += `</div>`;
  });

  html += `</div>`;
  dynamicFieldsContainer.innerHTML = html;
}

websiteTypeSelect.addEventListener('change', function () {
  const type = this.value;

  // Animate container
  dynamicFieldsContainer.style.opacity = '0';
  dynamicFieldsContainer.style.transform = 'translateY(-10px)';

  setTimeout(() => {
    generateDynamicFields(type);
    dynamicFieldsContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    dynamicFieldsContainer.style.opacity = '1';
    dynamicFieldsContainer.style.transform = 'translateY(0)';
  }, 200);
});

/** Pre-select package from pricing section CTA buttons */
document.querySelectorAll('.plan-btn[data-plan]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const plan = btn.getAttribute('data-plan');
    if (packageSelect && plan) {
      setTimeout(() => {
        packageSelect.value = plan;
        // Trigger change event for any listeners
        packageSelect.dispatchEvent(new Event('change'));
      }, 600); // Small delay to allow scroll first
    }
  });
});

/* ===================== FORM VALIDATION ===================== */
const form = document.getElementById('projectForm');

/** Validate a single field */
function validateField(field) {
  const errorEl = field.parentElement.querySelector('.form-error');
  let isValid = true;
  let message = '';

  field.classList.remove('error');

  if (field.required && !field.value.trim()) {
    isValid = false;
    message = 'This field is required.';
  } else if (field.type === 'email' && field.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(field.value.trim())) {
      isValid = false;
      message = 'Please enter a valid email address.';
    }
  } else if (field.type === 'tel' && field.value.trim()) {
    const phoneRegex = /^[0-9+\-\s]{10,15}$/;
    if (!phoneRegex.test(field.value.trim())) {
      isValid = false;
      message = 'Please enter a valid phone number.';
    }
  } else if (field.type === 'url' && field.value.trim()) {
    try {
      new URL(field.value.trim());
    } catch {
      isValid = false;
      message = 'Please enter a valid URL (include https://).';
    }
  }

  if (errorEl) errorEl.textContent = message;
  if (!isValid) field.classList.add('error');

  return isValid;
}

/** Validate entire form */
function validateForm() {
  const requiredFields = form.querySelectorAll('[required]');
  let allValid = true;

  requiredFields.forEach((field) => {
    if (!validateField(field)) allValid = false;
  });

  return allValid;
}

// Real-time validation
form.addEventListener('input', debounce((e) => {
  if (e.target.hasAttribute('required') || e.target.type === 'email' || e.target.type === 'tel') {
    validateField(e.target);
  }
}, 500));

form.addEventListener('blur', (e) => {
  if (e.target.hasAttribute('required') || e.target.tagName === 'SELECT') {
    validateField(e.target);
  }
}, true);

/* ===================== FORM SUBMISSION WITH EMAILJS ===================== */
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoading = submitBtn.querySelector('.btn-loading');
const successMsg = document.getElementById('form-success');
const errorMsg = document.getElementById('form-error');

/** Collect all form data into a structured object */
function collectFormData() {
  const formData = new FormData(form);
  const data = {};

  formData.forEach((value, key) => {
    if (key !== '_honey') {
      data[key] = value;
    }
  });

  // Add metadata
  data.submission_time = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  data.page_url = window.location.href;
  data.user_agent = navigator.userAgent.substring(0, 100);

  return data;
}

/** Show loading state */
function setLoading(loading) {
  if (loading) {
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
  } else {
    btnText.style.display = 'inline-flex';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
  }
}

/** Format data for email template */
function formatEmailData(data) {
  const planLabels = {
    starter: 'Starter — ₹1,999',
    business: 'Business — ₹4,999',
    premium: 'Premium — ₹9,999',
  };

  return {
    // Standard fields
    from_name: data.fullName || 'Not provided',
    business_name: data.businessName || 'Not provided',
    email: data.email || 'Not provided',
    mobile: data.mobile || 'Not provided',
    whatsapp: data.whatsapp || 'Not provided',
    city: data.city || 'Not provided',
    selected_package: planLabels[data.package] || data.package || 'Not selected',
    website_type: data.websiteType || 'Not selected',
    project_description: data.description || 'Not provided',

    // References
    drive_link: data.driveLink || 'Not provided',
    timeline: data.timeline || 'Not specified',
    reference_url: data.referenceUrl || 'Not provided',

    // Metadata
    submission_time: data.submission_time,

    // Dynamic fields (concatenated for email)
    extra_details: Object.keys(data)
      .filter(k => !['fullName','businessName','email','mobile','whatsapp','city','package','websiteType','description','driveLink','timeline','referenceUrl','submission_time','page_url','user_agent'].includes(k))
      .map(k => `${k}: ${data[k]}`)
      .join('\n') || 'None',

    // WhatsApp deep link
    whatsapp_link: `https://wa.me/${data.whatsapp?.replace(/\D/g, '') || ''}`,

    // To email
    to_email: CONFIG.EMAIL,
    reply_to: data.email || CONFIG.EMAIL,
  };
}

/** Handle form submission */
form.addEventListener('submit', async function (e) {
  e.preventDefault();

  // Honeypot check
  const honeypot = form.querySelector('input[name="_honey"]');
  if (honeypot && honeypot.value) {
    console.warn('Spam detected via honeypot.');
    return;
  }

  // Validate form
  if (!validateForm()) {
    // Scroll to first error
    const firstError = form.querySelector('.form-control.error');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError.focus();
    }
    return;
  }

  // Collect and format data
  const rawData = collectFormData();
  const emailData = formatEmailData(rawData);

  // Show loading state
  setLoading(true);
  hide(successMsg);
  hide(errorMsg);

  try {
    // Send via EmailJS
    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      emailData,
      EMAILJS_CONFIG.PUBLIC_KEY
    );

    if (response.status === 200) {
      // Success
      show(successMsg);
      form.reset();
      dynamicFieldsContainer.innerHTML = '';

      // Scroll to success message
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Reset after 8 seconds
      setTimeout(() => hide(successMsg), 8000);

      // Send WhatsApp notification link
      const waMessage = encodeURIComponent(
        `Hi Arvind! I just submitted a project request on your website.\n\n` +
        `Name: ${rawData.fullName}\n` +
        `Package: ${emailData.selected_package}\n` +
        `Type: ${rawData.websiteType}\n` +
        `Phone: ${rawData.mobile}\n\n` +
        `Please check your email for full details.`
      );

      // Auto-open WhatsApp after 2 seconds
      setTimeout(() => {
        window.open(`https://wa.me/${CONFIG.WHATSAPP}?text=${waMessage}`, '_blank');
      }, 2000);
    }
  } catch (err) {
    console.error('EmailJS Error:', err);
    show(errorMsg);
    errorMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => hide(errorMsg), 10000);
  } finally {
    setLoading(false);
  }
});

/* ===================== CURRENT YEAR IN FOOTER ===================== */
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ===================== PRICING CTA PRE-SELECT ===================== */
/**
 * When user clicks a pricing plan CTA, it scrolls to the form
 * and pre-selects the corresponding package in the form dropdown.
 */
document.querySelectorAll('.plan-btn[data-plan]').forEach((btn) => {
  btn.addEventListener('click', function () {
    const plan = this.getAttribute('data-plan');
    setTimeout(() => {
      if (packageSelect) {
        packageSelect.value = plan;
        // Visual feedback
        packageSelect.style.borderColor = 'var(--gold)';
        packageSelect.style.boxShadow = '0 0 0 3px rgba(212, 168, 67, 0.15)';
        setTimeout(() => {
          packageSelect.style.borderColor = '';
          packageSelect.style.boxShadow = '';
        }, 2000);
      }
    }, 700);
  });
});

/* ===================== LAZY LOADING IMAGES ===================== */
if ('loading' in HTMLImageElement.prototype) {
  // Native lazy loading — already set in HTML with loading="lazy"
} else {
  // Fallback for older browsers
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        imageObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach((img) => imageObserver.observe(img));
}

/* ===================== NAVBAR LINK SMOOTH SCROLL ===================== */
document.querySelectorAll('.nav-link, .footer-link').forEach((link) => {
  link.addEventListener('click', function () {
    closeMobileMenu();
  });
});

/* ===================== FLOATING BUTTON PULSE ANIMATION ===================== */
const floatWhatsapp = document.getElementById('floatWhatsapp');

// Add pulse effect to WhatsApp button after 3 seconds
setTimeout(() => {
  if (floatWhatsapp) {
    floatWhatsapp.style.animation = 'none';
    const pulse = document.createElement('style');
    pulse.textContent = `
      @keyframes floatPulse {
        0% { box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4); }
        50% { box-shadow: 0 4px 40px rgba(37, 211, 102, 0.8), 0 0 0 12px rgba(37, 211, 102, 0.1); }
        100% { box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4); }
      }
      #floatWhatsapp { animation: floatPulse 2.5s ease-in-out infinite; }
    `;
    document.head.appendChild(pulse);
  }
}, 3000);

/* ===================== HERO PARTICLE PARALLAX ===================== */
window.addEventListener('mousemove', throttle((e) => {
  const particles = document.querySelectorAll('.particle');
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  particles.forEach((p, i) => {
    const speed = (i + 1) * 0.8;
    p.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
}, 30));

/* ===================== TYPEWRITER EFFECT (Hero Badge) ===================== */
// Already handled with CSS animation shimmer

/* ===================== PERFORMANCE: REMOVE UNUSED ANIMATIONS ON MOBILE ===================== */
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
if (mq.matches) {
  // Disable all CSS transitions for users who prefer reduced motion
  document.documentElement.style.setProperty('--transition-fast', '0.01ms');
  document.documentElement.style.setProperty('--transition-normal', '0.01ms');
  document.documentElement.style.setProperty('--transition-slow', '0.01ms');

  // Show all animated elements immediately
  animateElements.forEach((el) => el.classList.add('visible'));
}

/* ===================== INITIALIZE ===================== */
document.addEventListener('DOMContentLoaded', () => {
  // Trigger initial animations for above-fold elements
  setTimeout(() => {
    const aboveFoldElements = document.querySelectorAll('.hero .animate-fade-up');
    aboveFoldElements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('visible');
      }, i * 100);
    });
  }, 100);

  // Set current year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  console.log(
    `%c🚀 ${CONFIG.BUSINESS_NAME}\n%cBuilt with ❤️ by Arvind Jaisal | arvindjaisal.dev@gmail.com`,
    'color: #d4a843; font-size: 18px; font-weight: bold;',
    'color: #94a3b8; font-size: 12px;'
  );
});

/* ===================== SERVICE WORKER REGISTRATION (for PWA-ready) ===================== */
// Uncomment to enable offline support
/*
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((reg) => {
      console.log('SW registered:', reg);
    }).catch((err) => {
      console.log('SW registration failed:', err);
    });
  });
}
*/
