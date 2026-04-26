 // ── Mobile nav
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('mobile-open')));

  // ── FAQ accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // ── Live Chat
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatMsgs = document.getElementById('chatMsgs');
  chatToggle.addEventListener('click', () => chatWindow.classList.toggle('open'));

  const botReplies = [
    "Terima kasih! Tim kami akan segera merespons 😊",
    "Oke, bisa ceritakan lebih detail proyek Anda?",
    "Untuk estimasi biaya, kami bisa survey gratis ke lokasi Anda!",
    "Silakan hubungi kami di WhatsApp untuk respon lebih cepat ya 👉 +62 812-3456-7890",
  ];
  let replyIdx = 0;

  function sendChatMsg() {
    const val = chatInput.value.trim();
    if (!val) return;
    const out = document.createElement('div');
    out.className = 'chat-msg-out';
    out.textContent = val;
    chatMsgs.appendChild(out);
    chatInput.value = '';
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
    setTimeout(() => {
      const inMsg = document.createElement('div');
      inMsg.className = 'chat-msg-in';
      inMsg.textContent = botReplies[replyIdx % botReplies.length];
      replyIdx++;
      chatMsgs.appendChild(inMsg);
      chatMsgs.scrollTop = chatMsgs.scrollHeight;
    }, 900);
  }
  chatSend.addEventListener('click', sendChatMsg);
  chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendChatMsg(); });

  // ── Contact form
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('.btn-submit');
    btn.textContent = '✅ Terkirim! Kami akan menghubungi Anda segera.';
    btn.style.background = '#4ade80';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '🚀 Kirim & Dapatkan Estimasi Gratis';
      btn.style.background = '';
      btn.disabled = false;
      this.reset();
    }, 4000);
  });

  // ── Navbar shrink on scroll
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.style.height = window.scrollY > 50 ? '58px' : '70px';
  });