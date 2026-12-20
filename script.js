// Megha's Editorial High-Fashion Portfolio - Interaction Engine

document.addEventListener('DOMContentLoaded', () => {
  // Global Interactivity Coordinates & States
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, targetX: window.innerWidth / 2, targetY: window.innerHeight / 2 };
  let isSoundEnabled = false;
  
  // ----------------------------------------------------
  // 1. DYNAMIC CANVAS PARTICLE BACKGROUND (GOLD GLITTER)
  // ----------------------------------------------------
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  const particleCount = 60; // Clean, elegant, non-cluttered
  
  // Resize handler
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Particle class definition
  class Particle {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2.2 + 0.6; // Small, delicate stardust grains
      this.alpha = Math.random() * 0.4 + 0.1;
      this.glowSpeed = Math.random() * 0.02 + 0.005;
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      // Infinite wrap-around bounds
      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      
      // Floating pulse
      this.alpha += this.glowSpeed;
      if (this.alpha > 0.6 || this.alpha < 0.1) {
        this.glowSpeed = -this.glowSpeed;
      }
      
      // Faint magnetic interaction (gentle floating drag)
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.hypot(dx, dy);
      
      if (distance < 180) {
        this.x += dx * 0.002;
        this.y += dy * 0.002;
      }
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 160, 84, ${this.alpha})`; // Matte Luxury Gold
      ctx.shadowBlur = 4;
      ctx.shadowColor = 'rgba(201, 160, 84, 0.3)';
      ctx.fill();
    }
  }
  
  // Initialize particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  // Canvas animation frame loop
  function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Process particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();
  
  
  // ----------------------------------------------------
  // 2. PREMIUM CUSTOM CURSOR INTERPOLATION
  // ----------------------------------------------------
  const dotCursor = document.getElementById('custom-cursor');
  const ringCursor = document.getElementById('custom-cursor-ring');
  
  let ringX = 0, ringY = 0;
  
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
    
    // Immediately position the fine inner dot
    dotCursor.style.left = `${e.clientX}px`;
    dotCursor.style.top = `${e.clientY}px`;
    
    // Feed coordinates to canvas logic
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  
  // Interpolated smooth render loop for custom outer cursor ring
  function animateCursor() {
    ringX += (mouse.targetX - ringX) * 0.12;
    ringY += (mouse.targetY - ringY) * 0.12;
    
    ringCursor.style.left = `${ringX}px`;
    ringCursor.style.top = `${ringY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  
  // Magnetic Hover state management
  const hoverables = 'a, button, input, textarea, .editorial-social-btn, .gallery-card, .soft-skill-tag';
  
  function addCursorHoverListeners() {
    document.querySelectorAll(hoverables).forEach(el => {
      if (el.dataset.hoverBound) return;
      el.dataset.hoverBound = 'true';
      
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering');
      });
    });
  }
  addCursorHoverListeners();
  
  
  // ----------------------------------------------------
  // 3. SYNTHESIZED WEB AUDIO FEEDBACK LAYER
  // ----------------------------------------------------
  let audioCtx = null;
  const soundToggle = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundText = document.getElementById('sound-text');
  
  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }
  
  // Synthesizes a high-end editorial paper click sound
  function playClickSound(freq = 1100, duration = 0.05) {
    if (!isSoundEnabled) return;
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'triangle'; // Soft, warm texture
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + duration);
    
    gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }
  
  soundToggle.addEventListener('click', () => {
    isSoundEnabled = !isSoundEnabled;
    
    if (isSoundEnabled) {
      soundToggle.style.borderColor = 'var(--accent-gold)';
      soundIcon.className = 'fa-solid fa-volume-high';
      soundIcon.style.color = 'var(--accent-gold)';
      soundText.innerText = 'SOUND ON';
      initAudio();
      playClickSound(1400, 0.12); // Confirm soft chime
    } else {
      soundToggle.style.borderColor = 'var(--card-border)';
      soundIcon.className = 'fa-solid fa-volume-xmark';
      soundIcon.style.color = 'var(--text-muted)';
      soundText.innerText = 'SOUND OFF';
    }
  });
  
  // Bind click sounds globally
  document.addEventListener('click', (e) => {
    if (e.target.closest(hoverables)) {
      playClickSound();
    }
  });
  
  
  // ----------------------------------------------------
  // 4. PURE VANILLA JS 3D CARD TILT MATH
  // ----------------------------------------------------
  const cards = document.querySelectorAll('[data-tilt]');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside element
      const y = e.clientY - rect.top;  // y position inside element
      
      const width = rect.width;
      const height = rect.height;
      
      // Map mouse position coordinates between -0.5 and 0.5
      const normalizedX = (x / width) - 0.5;
      const normalizedY = (y / height) - 0.5;
      
      // Calculate rotation angles (delicate, maximum 8 degrees tilt)
      const rotateX = -normalizedY * 8; 
      const rotateY = normalizedX * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      
      card.style.setProperty('--mouse-x', `${(x / width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / height) * 100}%`);
    });
    
    card.addEventListener('mouseleave', () => {
      // Smooth reset to origin
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
  
  
  // ----------------------------------------------------
  // 5. ANIMATED TYPING EFFECT
  // ----------------------------------------------------
  const typingTextEl = document.getElementById('typing-text');
  const occupations = [
    'Full Stack Web Developer',
    'MCA Postgraduate Student',
    'SQL & Database Developer',
    'JEC Placement Coordinator'
  ];
  
  let currentWordIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function typeEffect() {
    const currentWord = occupations[currentWordIndex];
    
    if (isDeleting) {
      typingTextEl.textContent = currentWord.substring(0, currentCharIndex - 1);
      currentCharIndex--;
      typingSpeed = 50; // Deletes faster
    } else {
      typingTextEl.textContent = currentWord.substring(0, currentCharIndex + 1);
      currentCharIndex++;
      typingSpeed = 100; // Standard speed
    }
    
    // State transitions
    if (!isDeleting && currentCharIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 2200; // Pause at full word
    } else if (isDeleting && currentCharIndex === 0) {
      isDeleting = false;
      currentWordIndex = (currentWordIndex + 1) % occupations.length;
      typingSpeed = 600; // Pause before typing new word
    }
    
    setTimeout(typeEffect, typingSpeed);
  }
  
  // Kickstart typing loop
  setTimeout(typeEffect, 800);
  
  
  // ----------------------------------------------------
  // 6. SANDBOXED MODAL PREVIEW IFRAME POPUP
  // ----------------------------------------------------
  const previewModal = document.getElementById('preview-modal');
  const modalIframe = document.getElementById('modal-iframe');
  const modalPlaceholder = document.getElementById('modal-placeholder');
  const modalProjectTitle = document.getElementById('modal-project-title');
  const closeModalBtn = document.getElementById('close-modal');
  
  // Event listener to open modal view
  document.querySelectorAll('.launch-demo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = e.target.closest('.gallery-card');
      const projectTitle = card.querySelector('.gallery-title').innerText;
      const demoUrl = btn.dataset.src;
      
      modalProjectTitle.innerText = `${projectTitle} - Interactive Sandbox`;
      modalPlaceholder.style.display = 'flex';
      modalIframe.style.display = 'none';
      
      // Load source url
      modalIframe.src = demoUrl;
      previewModal.classList.add('active');
      
      // Transition out the loading spinner once rendered
      modalIframe.onload = () => {
        modalPlaceholder.style.display = 'none';
        modalIframe.style.display = 'block';
      };
    });
  });
  
  // Close modal logic
  function closeModal() {
    previewModal.classList.remove('active');
    modalIframe.src = ''; // Clean iframe allocation
  }
  
  closeModalBtn.addEventListener('click', closeModal);
  previewModal.addEventListener('click', (e) => {
    if (e.target === previewModal) {
      closeModal();
    }
  });
  
  // Escape key closure handler
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
  
  
  // ----------------------------------------------------
  // 7. DIRECT CONTACT FORM AND SUCCESS LAYER
  // ----------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const successOverlay = document.getElementById('form-success-overlay');
  const successResetBtn = document.getElementById('success-reset-btn');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animate successful messaging layer
    successOverlay.classList.add('show');
    playClickSound(1300, 0.3); // synthesized success chime
    
    // Clear form inputs
    contactForm.reset();
  });
  
  successResetBtn.addEventListener('click', () => {
    successOverlay.classList.remove('show');
  });
  
});
