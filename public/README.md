# 🚀 Arvind Jaisal Web Solutions — Premium Agency Website

**A complete, production-ready premium website development agency landing page.**

---

## 📋 Overview

| Item | Detail |
|------|--------|
| **Brand** | Arvind Jaisal Web Solutions |
| **Developer** | Arvind Jaisal |
| **Location** | Varanasi, Uttar Pradesh, India |
| **Contact** | arvindjaisal.dev@gmail.com |
| **WhatsApp** | +91 8573074117 |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Glassmorphism, Animations
- **Vanilla JavaScript (ES6+)** — No frameworks, pure performance
- **EmailJS** — Client-side email without backend
- **Font Awesome 6** — Icons
- **Google Fonts** — Playfair Display, Space Grotesk, Inter
- **Deployed via** — Vercel / GitHub Pages

---

## 📁 File Structure

```
/
├── index.html              # Main HTML file
├── public/
│   ├── style.css           # Complete stylesheet
│   ├── script.js           # Main JavaScript
│   ├── emailjs-config.js   # EmailJS configuration
│   ├── favicon.svg         # SVG favicon
│   ├── manifest.json       # PWA manifest
│   ├── robots.txt          # SEO robots
│   ├── sitemap.xml         # XML sitemap
│   ├── hero-bg.jpg         # Hero background image
│   ├── avatar.jpg          # Developer photo
│   ├── portfolio-1.jpg     # Portfolio images
│   ├── portfolio-2.jpg
│   ├── portfolio-3.jpg
│   ├── portfolio-4.jpg
│   ├── portfolio-5.jpg
│   └── portfolio-6.jpg
└── README.md
```

---

## ⚙️ Configuration

### Business Details
All business details are in one place in `script.js`:

```javascript
const CONFIG = {
  BUSINESS_NAME: 'Arvind Jaisal Web Solutions',
  PHONE: '+918573074117',
  WHATSAPP: '918573074117',
  EMAIL: 'arvindjaisal.dev@gmail.com',
  ADDRESS: 'Varanasi, Uttar Pradesh, India',
  SOCIAL_LINKS: { ... }
};
```

### EmailJS Setup
In `emailjs-config.js`:

```javascript
const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'gmoTcDWuk1WWjhlC-',
  SERVICE_ID: 'service_oms9w9w',
  TEMPLATE_ID: 'template_5gfwkcn',
};
```

**EmailJS Template Variables:**
- `{{from_name}}` — Client name
- `{{email}}` — Client email
- `{{mobile}}` — Client mobile
- `{{whatsapp}}` — Client WhatsApp
- `{{selected_package}}` — Chosen plan
- `{{website_type}}` — Website type
- `{{project_description}}` — Project details
- `{{extra_details}}` — Dynamic type-specific fields
- `{{submission_time}}` — Submission timestamp
- `{{whatsapp_link}}` — Clickable WhatsApp link

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### GitHub Pages
```bash
# Push to main branch
git add .
git commit -m "Deploy Arvind Jaisal Web Solutions"
git push origin main

# Enable GitHub Pages in repository settings
# Source: main branch / root directory
```

### Manual Upload
Just upload all files to any static web hosting provider.

---

## ✨ Features

- ✅ **Sticky Navbar** with active link highlighting
- ✅ **Hero Section** with animated particles and parallax
- ✅ **Trust Strip** with key selling points
- ✅ **8 Service Cards** with hover effects
- ✅ **5-Step Process** timeline
- ✅ **3 Pricing Plans** with most popular highlight
- ✅ **Portfolio Grid** with filter and hover overlay
- ✅ **Why Choose Me** section with benefits grid
- ✅ **6 Testimonials** with star ratings
- ✅ **Dynamic Smart Form** with type-based fields
- ✅ **8 FAQ Items** with accordion
- ✅ **Contact Section** with Google Map
- ✅ **Premium Footer** with all links
- ✅ **Floating WhatsApp + Call buttons**
- ✅ **Back to Top button**
- ✅ **Scroll Progress Bar**
- ✅ **Counter Animation** for stats
- ✅ **EmailJS Integration** for form submission
- ✅ **Spam Protection** (Honeypot)
- ✅ **Form Validation** (client-side)
- ✅ **SEO Optimized** (meta tags, OG, Twitter cards)
- ✅ **Sitemap + Robots.txt**
- ✅ **Mobile First Responsive**
- ✅ **Accessibility Ready** (ARIA labels)
- ✅ **Reduced Motion Support**
- ✅ **Glassmorphism Design**
- ✅ **Dark Navy + Gold + Electric Blue** color scheme

---

## 📊 Performance Targets

| Metric | Target |
|--------|--------|
| Performance | 90+ |
| Accessibility | 90+ |
| Best Practices | 90+ |
| SEO | 95+ |

---

## 📞 Social Links

| Platform | Link |
|----------|------|
| Instagram | [@arvindjaisal](https://www.instagram.com/arvindjaisal) |
| Facebook | [Arvind Jaisal](https://www.facebook.com/share/1GD11MMg1v/) |
| LinkedIn | [arvind-jaisal](https://www.linkedin.com/in/arvind-jaisal) |
| Twitter/X | [@arvindjaisal](https://twitter.com/arvindjaisal) |
| Threads | [@arvindjaisal](https://www.threads.com/@arvindjaisal) |

---

## 📝 License

Copyright © 2025 Arvind Jaisal Web Solutions. All Rights Reserved.

---

*Made with ❤️ in Varanasi, India*
