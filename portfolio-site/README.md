# Sheldon Vinoth Kumar A — Software Developer Portfolio

[![Portfolio Status](https://img.shields.io/badge/Status-Available%20for%20Hire-emerald?style=for-the-badge&logo=statuspage)](https://sheldoneyy2002-star.github.io/portfolio-site/)
[![Location](https://img.shields.io/badge/Location-Muscat%2C%20Oman-blue?style=for-the-badge&logo=google-maps)](https://sheldoneyy2002-star.github.io/portfolio-site/)
[![Degree](https://img.shields.io/badge/Education-MCA%20(GPA%207.5%2F10)-indigo?style=for-the-badge&logo=academia)](https://sheldoneyy2002-star.github.io/portfolio-site/)
[![Cybersecurity](https://img.shields.io/badge/Cyber%20Security-PGD%20(GPA%208.0%2F10)-purple?style=for-the-badge&logo=shield)](https://sheldoneyy2002-star.github.io/portfolio-site/)

> Modern, high-performance enterprise portfolio website built with a Fortune-500 aesthetic (Linear / Stripe inspired). Showcasing end-to-end full-stack architectures, CodeIgniter 4 flagship systems, cybersecurity credentials, and production engineering capabilities.

---

## 🌟 Live Demo & Deployment

- **Live Public URL**: [https://sheldoneyy2002-star.github.io/portfolio-site/](https://sheldoneyy2002-star.github.io/portfolio-site/)
- **100% Mobile & Tablet Optimized**: Fully responsive with iOS/Android touch drawer, smooth scrolling, and adaptive typography.
- **Automated Deployment**: Powered by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.
- **Alternative Free 1-Click Hosting**: Fully compatible with Vercel and Netlify.
- **Local Access**: Open `index.html` in any web browser or mobile emulator.

---

## 👨‍💻 About Sheldon Vinoth Kumar A

- **Location**: Muscat, Oman (Indian National, Valid Oman Light Vehicle Driving License)
- **Email**: [sheldoneyy2002@gmail.com](mailto:sheldoneyy2002@gmail.com)
- **Phone / WhatsApp**: [(+968) 76386580](tel:+96876386580) | [WhatsApp Direct](https://wa.me/96876386580)
- **Education**:
  - **Master of Computer Applications (MCA)** — Sacred Heart College (Autonomous), Jul 2025 · **GPA: 7.5 / 10**
  - **Post Graduate Diploma in Cyber Security (PGDCS)** — Sacred Heart College (Autonomous), Jul 2025 · **GPA: 8.0 / 10**
  - **Bachelor of Computer Applications (BCA)** — Don Bosco College, Sep 2021 · **GPA: 7.2 / 10**
- **Internship**: Queenbug Technologies, Bengaluru, India (Nov 2024 – Mar 2025)

---

## 🚀 Flagship Project: Task Management & Ticket Raising System (Codename: Seldon)

An enterprise multi-tenant MVC web platform built from scratch to streamline internal project delegation, issue tracking, and automated reporting.

### Core Stack & Architecture
- **Framework**: CodeIgniter 4.7.5 (PHP 8.2.12)
- **Database**: PostgreSQL 18.1 (17 Relational Tables, Foreign Key cascades, index optimization)
- **Frontend**: Bootstrap 5.3, Vanilla JavaScript (ES6+), Chart.js 4.4
- **Testing**: **23 Automated PHPUnit Tests (165 Assertions)** · 100% Passing
- **Security Protocols**:
  - 4-Tier Role-Based Access Control (Superadmin, Project Manager, Employee, Client)
  - Breadth-First Search (BFS) graph cycle detection preventing circular task dependencies
  - Cryptographic SHA-256 tokens for secure client support tickets
  - CSRF protection, SQL injection prevention via Query Builder, session security
- **Multi-Channel Alerts**: Desktop Web Notification API push, Web Audio API synthesis chime, and Gmail SMTP notifications.

---

## 🛠️ Technology Stack & Skills Matrix

| Category | Technologies & Tools |
| :--- | :--- |
| **Backend & Core** | PHP 8.2, CodeIgniter 4, Python, RESTful API Design, MVC Architecture, Object-Oriented PHP |
| **Databases** | PostgreSQL 18.1, MySQL, SQLite, Firebase Firestore |
| **Frontend & UI** | JavaScript (ES6+), HTML5, CSS3 / Sass, Bootstrap 5, Chart.js, Glassmorphism, CSS Grid & Flexbox |
| **Mobile Development** | Android Studio, Java, XML Layouts, Firebase Auth, Background Services |
| **Security & Quality** | OWASP Top 10 Defense, RBAC, PHPUnit Automated Testing, SHA-256 Hashing, Session Hardening |
| **Tools & Platforms** | Git, GitHub, VS Code, Postman, pgAdmin 4, phpMyAdmin, Linux / Windows |

---

## ✨ Portfolio Key Features

1. **Autonomous AI Ambient Engine**:
   - 30 FPS high-definition background video loop (`assets/background.mp4`) depicting AI neural synapses and electrical spark pulses.
   - 60 FPS interactive HTML5 canvas particle network reacting dynamically to mouse movement with synaptic connection beams.
   - Contrast-protection radial gradient overlay ensuring 100% readability of typography.
2. **Fortune-500 Enterprise Typography & Alignment**:
   - Typography powered by **Plus Jakarta Sans** and **Outfit** (standard for OpenAI, Stripe, Linear).
   - Unified glassmorphic cards with balanced padding, 12-column grid system, and symmetric alignment across all viewports.
3. **Enterprise Direct-Dispatch Contact Hub**:
   - **One-Click Gmail Web Dispatch**: Pre-fills the visitor's subject and message in `mail.google.com` to guarantee 100% deliverability directly into Sheldon's Gmail inbox with zero third-party relay errors.
   - **One-Click WhatsApp Dispatch**: Instant direct chat trigger for Sheldon's Muscat mobile number `(+968) 76386580`.
   - **One-Click Clipboard Utility**: Fast copy tool for email and phone numbers.
4. **Interactive Architecture Modal & Developer Terminal**:
   - Deep-dive architectural breakdown of the Seldon system specifications.
   - Interactive CLI terminal widget featuring custom commands (`seldon`, `skills`, `certs`, `contact`, `clear`).
5. **Theme Engine & Navigation**:
   - Zero-flicker Dark / Light mode toggle with persistent `localStorage` memory.
   - Floating glassmorphic Back-to-Top quick action button with smooth window scroll.

---

## 📂 Project Directory Structure

```text
portfolio-site/
├── assets/
│   ├── background.mp4         # 30fps seamless AI neural background video
│   ├── profile.jpg            # High-density 1200x1200 Retina portrait
│   └── profile-orig.jpg       # Master archival photograph
├── css/
│   └── styles.css             # Enterprise styling, variables, glassmorphism, responsive grid
├── js/
│   └── main.js                # AI canvas, typewriter, terminal, theme toggle, contact dispatcher
├── index.html                 # Semantic HTML5 root web portal
└── README.md                  # Comprehensive repository documentation
```

---

## 💻 Local Development Setup

To run this portfolio locally on your machine:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/sheldoneyy2002-star/portfolio-site.git
   cd portfolio-site
   ```

2. **Open directly in browser**:
   - Double-click `index.html` or open in Chrome / Edge / Firefox:
     ```text
     file:///path/to/portfolio-site/index.html
     ```

3. **Or run via a local lightweight server**:
   ```bash
   # Using Python
   python -m http.server 8080

   # Or using Node.js
   npx serve .
   ```
   Navigate to `http://localhost:8080` in your web browser.

---

## 📄 License & Attribution

Developed by **Sheldon Vinoth Kumar A** © 2026. All rights reserved.  
Open for recruiters, hiring managers, and enterprise collaborations worldwide.
