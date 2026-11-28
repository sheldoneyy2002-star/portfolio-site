/**
 * SHELDON VINOTH KUMAR A — GLOBAL ENTERPRISE PORTFOLIO JAVASCRIPT
 * Architecture: Fortune-500 MNC Enterprise Standard
 * Features:
 *   - AI Neural Network Ambient Canvas (Synapses, Pulse Spark Nodes, Mouse Affinity)
 *   - Autonomous Background AI Video Engine with Fail-Safe Controls
 *   - Smooth Scroll & Dedicated Enterprise Back-to-Top Architecture
 *   - Direct Backend Contact Dispatch to sheldoneyy2002@gmail.com (FormSubmit API)
 *   - Interactive System Architecture Shell & Flagship Seldon Engine
 *   - Dynamic Skills Matrix Filter & 1-Click Clipboard Utilities
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initVideoControls();
  initParticleCanvas();
  initTypewriter();
  initInteractiveTerminal();
  initSkillsFilter();
  initContactTools();
  initNavigation();
  initScrollToTop();
  updateCopyrightYear();
});

/* ==========================================
   1. Theme Management (Dark / Light)
   ========================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('sheldon_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('sheldon_theme', nextTheme);
      updateThemeIcon(nextTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  themeToggle.innerHTML = theme === 'light'
    ? `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path></svg>`
    : `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path></svg>`;
}

/* ==========================================
   2. Autonomous Background AI Video Engine
   ========================================== */
function initVideoControls() {
  const video = document.getElementById('bg-video');
  const toggleBtn = document.getElementById('video-toggle');
  if (!video) return;

  // Set muted state before play attempt to bypass strict autoplay policies
  video.muted = true;
  video.defaultMuted = true;

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Browser policy blocked autoplay: awaken upon first scroll or interaction
      const awakenVideo = () => {
        video.play().catch(() => {});
        window.removeEventListener('click', awakenVideo);
        window.removeEventListener('scroll', awakenVideo);
        window.removeEventListener('touchstart', awakenVideo);
      };
      window.addEventListener('click', awakenVideo);
      window.addEventListener('scroll', awakenVideo);
      window.addEventListener('touchstart', awakenVideo);
    });
  }

  if (toggleBtn) {
    const pauseIcon = toggleBtn.querySelector('.icon-pause');
    const playIcon = toggleBtn.querySelector('.icon-play');

    toggleBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play().catch(() => {});
        if (pauseIcon) pauseIcon.style.display = 'block';
        if (playIcon) playIcon.style.display = 'none';
        toggleBtn.setAttribute('title', 'Pause Background Video');
      } else {
        video.pause();
        if (pauseIcon) pauseIcon.style.display = 'none';
        if (playIcon) playIcon.style.display = 'block';
        toggleBtn.setAttribute('title', 'Play Background Video');
      }
    });
  }
}

/* ==========================================
   3. AI Neural Network Live Ambient Canvas
   ========================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height, nodes = [];
  const mouse = { x: -1000, y: -1000, radius: 180 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  const nodeCount = Math.min(width > 1024 ? 65 : (width > 600 ? 35 : 22), 80);

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      radius: Math.random() * 2.2 + 1.2,
      isHub: i % 8 === 0,
      hubAngle: Math.random() * Math.PI * 2
    });
  }

  // Active electrical synapses
  const pulses = [];
  for (let p = 0; p < 8; p++) {
    pulses.push({
      source: Math.floor(Math.random() * nodeCount),
      target: Math.floor(Math.random() * nodeCount),
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.012
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Update node positions
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0) n.x = width;
      if (n.x > width) n.x = 0;
      if (n.y < 0) n.y = height;
      if (n.y > height) n.y = 0;

      // Mouse attraction physics
      const dMouse = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (dMouse < mouse.radius) {
        const force = (1 - dMouse / mouse.radius) * 0.04;
        n.x += (mouse.x - n.x) * force;
        n.y += (mouse.y - n.y) * force;

        // Render direct synaptic ray to mouse cursor
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dMouse / mouse.radius) * 0.55})`;
        ctx.lineWidth = 1;
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      // Draw node circle
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = n.isHub ? 'rgba(56, 189, 248, 0.95)' : 'rgba(14, 165, 233, 0.75)';
      ctx.fill();

      // If Hub: draw rotating AI radar halo
      if (n.isHub) {
        n.hubAngle += 0.02;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + 6, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw interconnecting synaptic edges
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
        const maxDist = 135;
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.26;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();
        }
      }
    }

    // Render traveling electrical pulse packets
    for (let p = 0; p < pulses.length; p++) {
      const pulse = pulses[p];
      pulse.progress += pulse.speed;
      if (pulse.progress >= 1) {
        pulse.progress = 0;
        pulse.source = Math.floor(Math.random() * nodeCount);
        pulse.target = Math.floor(Math.random() * nodeCount);
      }

      const p1 = nodes[pulse.source];
      const p2 = nodes[pulse.target];
      if (p1 && p2 && Math.hypot(p1.x - p2.x, p1.y - p2.y) < 160) {
        const px = p1.x + (p2.x - p1.x) * pulse.progress;
        const py = p1.y + (p2.y - p1.y) * pulse.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================
   4. Hero Typewriter Animation
   ========================================== */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const roles = [
    'CodeIgniter 4 & Full-Stack Developer',
    'Enterprise PHP & PostgreSQL Architect',
    'Android (Java) & Mobile Engineer',
    'Cyber Security & RBAC Specialist',
    'Scalable MVC & API Solutions'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function tick() {
    const current = roles[roleIdx];

    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 45;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 95;
    }

    if (!isDeleting && charIdx === current.length) {
      typingSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 450;
    }

    setTimeout(tick, typingSpeed);
  }

  tick();
}

/* ==========================================
   5. Interactive Developer Terminal
   ========================================== */
function initInteractiveTerminal() {
  const output = document.getElementById('terminal-output');
  const chips = document.querySelectorAll('.chip-btn');
  if (!output) return;

  const commands = {
    'seldon': `<strong>[FLAGSHIP SPEC] Task Management & Ticket Raising System</strong><br/>
• Core: CodeIgniter 4.4, PHP 8.2, PostgreSQL 16, Bootstrap 5.3, Chart.js<br/>
• Verification: 23 PHPUnit Tests (165 Assertions) · 100% Passing<br/>
• Security: 4-Tier RBAC, CSRF, SHA-256 tokens, Session-guarded routes<br/>
• Architecture: Service Layer + Graph Cycle Detection for Task Dependencies`,
    'skills': `• Backend: CodeIgniter 4, PHP 8.2, Python, REST APIs, MVC Architecture<br/>
• Databases: PostgreSQL, MySQL, Firebase Firestore, SQLite<br/>
• Frontend: JavaScript (ES6+), HTML5, CSS3/Sass, Bootstrap 5, Chart.js<br/>
• Mobile: Android Studio, Java, XML, Firebase Auth & Push<br/>
• Security: OWASP Defense, RBAC, Data Encryption, JWT/Token Auth`,
    'certs': `• Certified Network Security Practitioner (CNSP) — The SecOps Group (May 2024)<br/>
• Post Graduate Diploma in Cyber Security — Sacred Heart College (GPA 8.0/10, Jul 2025)<br/>
• Master of Computer Applications (MCA) — Sacred Heart College (GPA 7.5/10, Jul 2025)`,
    'contact': `• Email: <a href="mailto:sheldoneyy2002@gmail.com" style="color:#38bdf8;">sheldoneyy2002@gmail.com</a><br/>
• Phone / WhatsApp: <a href="tel:+96876386580" style="color:#38bdf8;">(+968) 76386580</a> (Muscat, Oman)<br/>
• Availability: Immediate Joiner · On-Site Muscat & Global Remote<br/>
• License: Valid Oman Light Vehicle Driving License`,
    'clear': '__CLEAR__'
  };

  window.runTerminalCommand = function(cmd) {
    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }

    const res = commands[cmd] || `Command not found: '${cmd}'. Available: seldon, skills, certs, contact, clear`;
    const newBlock = document.createElement('div');
    newBlock.className = 'terminal-line';
    newBlock.innerHTML = `<div><span class="terminal-prompt">guest@sheldon:~$</span> <strong>${cmd}</strong></div><div style="color:#e2e8f0; margin-top:0.25rem;">${res}</div>`;
    output.appendChild(newBlock);
    output.scrollTop = output.scrollHeight;
  };

  chips.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) window.runTerminalCommand(cmd);
    });
  });
}

/* ==========================================
   6. Skills Matrix Tab Filter
   ========================================== */
function initSkillsFilter() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.skill-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================
   7. Contact Tools & Multi-Channel Direct Dispatcher
   ========================================== */
function initContactTools() {
  // 1-Click Clipboard Utilities
  window.copyText = function(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`Copied ${label} to clipboard!`);
    }).catch(() => {
      showToast(`Selected: ${text}`);
    });
  };

  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const statusMsg = document.getElementById('form-status-msg');
  const hiddenSubject = document.getElementById('hidden-subject');
  const btnGmail = document.getElementById('btn-send-gmail');
  const btnWa = document.getElementById('btn-send-whatsapp');
  const btnCopyMsg = document.getElementById('btn-copy-msg');

  function getFormData() {
    return {
      name: (document.getElementById('form-name').value || '').trim(),
      email: (document.getElementById('form-email').value || '').trim(),
      subject: (document.getElementById('form-subject').value || '').trim() || 'Software Developer Opportunity',
      message: (document.getElementById('form-message').value || '').trim()
    };
  }

  // 1. Direct Gmail Web Dispatch (100% Guaranteed Delivery from Sender to Sheldon)
  if (btnGmail) {
    btnGmail.addEventListener('click', () => {
      const { name, email, subject, message } = getFormData();
      if (!name || !message) {
        showToast('Please enter your name and message first.');
        document.getElementById('form-name').focus();
        return;
      }

      const emailSubject = encodeURIComponent(`${subject} — ${name}`);
      const emailBody = encodeURIComponent(`Hello Sheldon,\n\n${message}\n\n---\nSender Name: ${name}\nSender Email: ${email || 'Not provided'}\nSent from Sheldon Vinoth Kumar A Portfolio`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sheldoneyy2002@gmail.com&su=${emailSubject}&body=${emailBody}`;

      window.open(gmailUrl, '_blank', 'noopener,noreferrer');

      if (statusMsg) {
        statusMsg.style.display = 'block';
        statusMsg.style.background = 'rgba(14, 165, 233, 0.16)';
        statusMsg.style.border = '1px solid rgba(14, 165, 233, 0.45)';
        statusMsg.style.color = '#38bdf8';
        statusMsg.innerHTML = `
          <div style="font-weight: 700; font-size: 1rem; margin-bottom: 0.35rem;">✓ Gmail Web Compose Launched!</div>
          <div style="color: #f1f5f9; font-size: 0.88rem;">Your message is pre-filled and ready to send directly to <strong>sheldoneyy2002@gmail.com</strong>. Simply click "Send" in your Gmail tab!</div>
        `;
      }
      showToast('Gmail Web launched with pre-filled message!');
    });
  }

  // 2. Direct WhatsApp Dispatch (+968 76386580)
  if (btnWa) {
    btnWa.addEventListener('click', () => {
      const { name, email, subject, message } = getFormData();
      if (!name || !message) {
        showToast('Please enter your name and message first.');
        document.getElementById('form-name').focus();
        return;
      }

      const waText = encodeURIComponent(`Hello Sheldon, my name is ${name}${email ? ' (' + email + ')' : ''}.\nRegarding: ${subject}\n\n${message}`);
      const waUrl = `https://wa.me/96876386580?text=${waText}`;

      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (statusMsg) {
        statusMsg.style.display = 'block';
        statusMsg.style.background = 'rgba(37, 211, 102, 0.16)';
        statusMsg.style.border = '1px solid rgba(37, 211, 102, 0.45)';
        statusMsg.style.color = '#25d366';
        statusMsg.innerHTML = `
          <div style="font-weight: 700; font-size: 1rem; margin-bottom: 0.35rem;">✓ WhatsApp Chat Launched!</div>
          <div style="color: #f1f5f9; font-size: 0.88rem;">Your message is pre-filled for Sheldon at <strong>(+968) 76386580</strong>. Hit send in WhatsApp!</div>
        `;
      }
      showToast('WhatsApp launched with pre-filled message!');
    });
  }

  // 3. Copy Full Formatted Message
  if (btnCopyMsg) {
    btnCopyMsg.addEventListener('click', () => {
      const { name, email, subject, message } = getFormData();
      if (!name || !message) {
        showToast('Please enter your name and message first.');
        return;
      }

      const fullText = `To: sheldoneyy2002@gmail.com\nSubject: ${subject} — ${name}\n\nHello Sheldon,\n\n${message}\n\n---\nFrom: ${name} (${email || 'No email provided'})`;
      navigator.clipboard.writeText(fullText).then(() => {
        showToast('Full message copied to clipboard!');
        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.background = 'rgba(148, 163, 184, 0.16)';
          statusMsg.style.border = '1px solid rgba(148, 163, 184, 0.35)';
          statusMsg.style.color = '#f8fafc';
          statusMsg.innerHTML = `
            <div style="font-weight: 700; font-size: 1rem; margin-bottom: 0.35rem;">📋 Message Copied to Clipboard!</div>
            <div style="color: #cbd5e1; font-size: 0.88rem;">You can now paste and send this directly to <strong>sheldoneyy2002@gmail.com</strong> from any email provider or chat.</div>
          `;
        }
      });
    });
  }

  // 3. Primary Form Submit — Direct Delivery via Gmail Web
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, email, subject, message } = getFormData();

      if (!name || !message) {
        showToast('Please enter your name and message.');
        document.getElementById('form-name').focus();
        return;
      }

      const emailSubject = encodeURIComponent(`${subject} — ${name}`);
      const emailBody = encodeURIComponent(`Hello Sheldon,\n\n${message}\n\n---\nSender Name: ${name}\nSender Email: ${email || 'Not provided'}\nSent from Sheldon Vinoth Kumar A Portfolio`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sheldoneyy2002@gmail.com&su=${emailSubject}&body=${emailBody}`;

      // Launch Gmail Web compose
      const newTab = window.open(gmailUrl, '_blank');
      if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
        window.location.href = `mailto:sheldoneyy2002@gmail.com?subject=${emailSubject}&body=${emailBody}`;
      }

      if (statusMsg) {
        statusMsg.style.display = 'block';
        statusMsg.style.background = 'rgba(14, 165, 233, 0.16)';
        statusMsg.style.border = '1px solid rgba(14, 165, 233, 0.45)';
        statusMsg.style.color = '#38bdf8';
        statusMsg.innerHTML = `
          <div style="font-weight: 700; font-size: 1.05rem; margin-bottom: 0.35rem;">✓ Gmail Compose Window Launched!</div>
          <div style="color: #f1f5f9; font-size: 0.9rem;">Your message is pre-filled and ready to send directly to <strong>sheldoneyy2002@gmail.com</strong>. Simply click "Send" in your Gmail tab to deliver it straight into Sheldon's inbox!</div>
        `;
      }

      showToast('Opening Gmail with your pre-filled message...');
      contactForm.reset();
    });
  }
}

function showToast(msg) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3400);
}

/* ==========================================
   8. Navigation & Smooth Scrollspy
   ========================================== */
function initNavigation() {
  const toggleBtn = document.querySelector('.nav__toggle');
  const navMenu = document.getElementById('nav-menu');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navLinks = document.querySelectorAll('.nav__menu a');
  const sections = document.querySelectorAll('section[id]');
  const burgerIcon = toggleBtn ? toggleBtn.querySelector('.burger-icon') : null;
  const closeIcon = toggleBtn ? toggleBtn.querySelector('.close-icon') : null;

  function openMenu() {
    if (!navMenu) return;
    navMenu.classList.add('open');
    if (navBackdrop) navBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    if (burgerIcon) burgerIcon.style.display = 'none';
    if (closeIcon) closeIcon.style.display = 'block';
  }

  function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('open');
    if (navBackdrop) navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    if (burgerIcon) burgerIcon.style.display = 'block';
    if (closeIcon) closeIcon.style.display = 'none';
  }

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 140;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav__menu a[href*="#${sectionId}"]`);

      if (targetLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetLink.classList.add('active');
        } else {
          targetLink.classList.remove('active');
        }
      }
    });
  });
}

/* ==========================================
   9. Dedicated Enterprise Back-to-Top Architecture
   ========================================== */
function initScrollToTop() {
  const scrollBtn = document.getElementById('scroll-to-top');
  const footerTopBtn = document.getElementById('footer-back-to-top');

  const executeScrollToTop = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  };

  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', executeScrollToTop);
  }

  if (scrollBtn) {
    scrollBtn.addEventListener('click', executeScrollToTop);

    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 320) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    });
  }

  // Intercept any anchor pointing to #top
  document.querySelectorAll('a[href="#top"]').forEach(anchor => {
    anchor.addEventListener('click', executeScrollToTop);
  });
}

function updateCopyrightYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ==========================================
   10. Seldon System Architecture Modal
   ========================================== */
window.toggleProjectModal = function() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  const isHidden = modal.style.display === 'none' || !modal.style.display;
  modal.style.display = isHidden ? 'flex' : 'none';
  document.body.style.overflow = isHidden ? 'hidden' : '';
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('project-modal');
    if (modal && modal.style.display === 'flex') {
      window.toggleProjectModal();
    }
  }
});
