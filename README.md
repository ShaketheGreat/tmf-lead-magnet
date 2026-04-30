# TMF Lead Magnet Site

**Purpose:** Free Fundability Assessment landing page + email capture + funnel to paid offer

**Live URL:** https://fifth-venture-demo.netlify.app (Netlify default)
**Custom Domain:** [Configure in Netlify dashboard]

---

## 📁 Files

- **index.html** — Main landing page (hero + form + value props + social proof)
- **style.css** — Complete styling (responsive, dark blue + gold theme)
- **script.js** — Form handling + success modal + analytics hooks
- **netlify.toml** — Netlify configuration (redirects, headers, security)
- **logo.svg** — TMF logo placeholder (replace with actual logo.png)

---

## 🚀 Deployment

### Option 1: Netlify (Fastest)
1. Push this folder to GitHub
2. Connect repo to Netlify dashboard
3. Netlify auto-deploys on push
4. Configure custom domain in Netlify settings

### Option 2: Manual Netlify Upload
```bash
cd /home/shakethegreat/clawd/projects/tmf/lead-magnet-site
netlify deploy --prod
```

---

## 🔧 Configuration

### Form API Endpoint
Update `script.js` line ~14 to your actual lead capture API:
```javascript
const response = await fetch('YOUR_API_ENDPOINT', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
});
```

### Custom Logo
Replace `logo.svg` with actual logo image:
```html
<img src="logo.png" alt="Town Mayor Financial" class="logo">
```

### Google Analytics / Tracking
Add GA script before `</body>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 📊 Lead Flow

```
Landing → Email Capture → Success Modal → Funnel to Paid Offer
```

Forms submit to your API endpoint (fallback: localStorage if API unavailable).

---

## 🎯 What This Does

1. **Hero Section** — Introduces free assessment offer
2. **Email Form** — Captures 5 data points (name, business, email, phone, funding need)
3. **Value Props** — 3-card grid showing benefits
4. **Social Proof** — Stats (100+ businesses, $5M+ funded, 48hr turnaround)
5. **Success Modal** — Post-submit confirmation + funnel to paid program
6. **Responsive Design** — Mobile-optimized (CSS Grid auto-layout)

---

## 🔒 Security Headers

Netlify.toml includes:
- X-Frame-Options (prevents clickjacking)
- X-Content-Type-Options (prevents MIME sniffing)
- X-XSS-Protection
- Referrer-Policy
- Permissions-Policy

---

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+ (3-column grid)
- **Tablet:** 768px–1200px (2-column grid)
- **Mobile:** <768px (1-column stack)

---

## 🎨 Color Scheme

- **Primary Blue:** #1e3a8a (hero, buttons, headings)
- **Accent Blue:** #2563eb (links, hover states)
- **Gold:** #f59e0b (accents, logo)
- **Success Green:** #10b981 (confirmation modal)
- **Light Gray:** #f9fafb (section backgrounds)

---

## ✅ Ready to Deploy

Site is **production-ready**. Just:
1. Replace logo with actual image
2. Configure API endpoint
3. Push to GitHub
4. Deploy via Netlify
5. Point custom domain to Netlify

---

**Built:** 2026-04-30 | **Status:** Live
