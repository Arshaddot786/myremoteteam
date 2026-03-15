document.addEventListener('DOMContentLoaded', () => {
  const NAV = `<nav class="nav"><div class="nav-inner"><a href="index.html" class="nav-logo"><div class="logo-mark">M</div>My Remote Team</a><ul class="nav-links" id="navLinks"><li><a href="about.html">About</a></li><li class="nav-dropdown"><a href="services.html">Services</a><div class="dropdown-menu"><a href="services.html">All Services</a><a href="facebook-community-marketing.html">Facebook Community Marketing</a><a href="gmb-optimization.html">GMB Optimization</a><a href="review-management.html">Review Management</a><a href="white-label.html">White-Label Partnership</a></div></li><li><a href="case-studies.html">Case Studies</a></li><li><a href="white-label.html">Agency Partner</a></li><li><a href="contact.html">Contact</a></li></ul><a href="contact.html" class="btn btn-primary nav-btn" id="navBtn">Book a Free Call</a><button class="nav-toggle" id="navToggle"><span></span><span></span><span></span></button></div></nav>`;

  const FOOTER = `<footer><div class="footer-main"><div class="foot-brand"><div class="foot-logo"><div class="foot-logo-mark">M</div>My Remote Team</div><p>Organic local growth for home service businesses across the USA and Canada. Real conversations. Real leads. Zero ad spend.</p><div class="foot-contact"><a href="mailto:info@myremoteteam.io">✉ info@myremoteteam.io</a><a href="tel:6785418184">📞 678-541-8184</a><a>📍 Suwanee, Georgia, USA</a></div></div><div><h5>Pages</h5><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About Us</a></li><li><a href="services.html">Services</a></li><li><a href="case-studies.html">Case Studies</a></li><li><a href="contact.html">Contact</a></li></ul></div><div><h5>Services</h5><ul><li><a href="facebook-community-marketing.html">Facebook Community Marketing</a></li><li><a href="gmb-optimization.html">GMB Optimization</a></li><li><a href="review-management.html">Review Management</a></li><li><a href="white-label.html">White-Label Partnership</a></li></ul></div><div><h5>Company</h5><ul><li><a href="about.html">Our Story</a></li><li><a href="case-studies.html">Case Studies</a></li><li><a href="white-label.html">Agency Partner Program</a></li><li><a href="contact.html">Book a Strategy Call</a></li></ul></div></div><div class="footer-btm"><p>© 2026 My Remote Team. All rights reserved.</p><p>Organic Local Growth · No Ad Spend · USA & Canada 🇺🇸🇨🇦</p></div></footer>`;

  document.body.insertAdjacentHTML('afterbegin', NAV);
  document.body.insertAdjacentHTML('beforeend', FOOTER);

  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  const btn    = document.getElementById('navBtn');
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    btn.classList.toggle('open');
  });

  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-i');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-i').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
});
