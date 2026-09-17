/**
 * ChipCraftLab — Futuristic Interactive Systems Engine
 * Hardware Experiments & Embedded Lab Suite
 */

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initCyberCanvas();
  init3DTilt();
  initLabFilters();
  initCopyClone();
  initOscilloscope();
  initTextScramble();
});

/* ==========================================================================
   1. Smooth Scrolling for Navigation
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ==========================================================================
   2. Interactive Background Cyber Circuit Network Canvas
   ========================================================================== */
function initCyberCanvas() {
  const canvas = document.getElementById('cyber-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let nodes = [];
  let mouse = { x: null, y: null, radius: 140 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createNodes();
  }

  function createNodes() {
    nodes = [];
    const count = Math.floor((width * height) / 22000); // Responsive density
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.8 + 1.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03
      });
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  resize();

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      node.pulse += node.pulseSpeed;
      const currentRadius = node.radius + Math.sin(node.pulse) * 0.5;

      ctx.beginPath();
      ctx.arc(node.x, node.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(22, 216, 232, 0.4)';
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#16d8e8';
      ctx.fill();
      ctx.shadowBlur = 0;

      // Connect near nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dx = node.x - other.x;
        const dy = node.y - other.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          const alpha = (1 - dist / 130) * 0.18;
          ctx.strokeStyle = `rgba(22, 216, 232, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Mouse interactive links
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = node.x - mouse.x;
        const mdy = node.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mDist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          const mAlpha = (1 - mDist / mouse.radius) * 0.35;
          ctx.strokeStyle = `rgba(68, 240, 255, ${mAlpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. 3D Card Tilt and Specular Highlight
   ========================================================================== */
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-target');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (-8 to +8 deg)
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      // Set CSS variables for gradient position
      card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      card.style.setProperty('--mouse-x', '50%');
      card.style.setProperty('--mouse-y', '50%');
    });
  });
}

/* ==========================================================================
   4. Hardware Lab Filtering (MCU, FPGA, Displays)
   ========================================================================== */
function initLabFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const repoCards = document.querySelectorAll('.repo-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      repoCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   5. Copy Git Clone Command with Futuristic HUD Toast
   ========================================================================== */
function initCopyClone() {
  const copyButtons = document.querySelectorAll('.copy-clone-btn');
  const toast = document.getElementById('hud-toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const url = btn.getAttribute('data-url');
      const cloneCmd = `git clone ${url}`;

      try {
        await navigator.clipboard.writeText(cloneCmd);
        showToast(`COPIED: "${cloneCmd}"`);
      } catch (err) {
        // Fallback for clipboard
        const input = document.createElement('input');
        input.value = cloneCmd;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast(`COPIED: "${cloneCmd}"`);
      }

      // Visual button flash
      const originalText = btn.querySelector('.btn-copy-text').textContent;
      btn.querySelector('.btn-copy-text').textContent = 'DONE ✓';
      btn.style.borderColor = 'var(--cyan)';
      btn.style.color = 'var(--cyan)';
      setTimeout(() => {
        btn.querySelector('.btn-copy-text').textContent = originalText;
        btn.style.borderColor = '';
        btn.style.color = '';
      }, 1800);
    });
  });

  function showToast(text) {
    if (!toast) return;
    toastMsg.textContent = text;
    toast.classList.add('active');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('active');
    }, 2800);
  }
}

/* ==========================================================================
   6. Real-Time Hardware Oscilloscope Simulation
   ========================================================================== */
function initOscilloscope() {
  const canvas = document.getElementById('scope-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let offset = 0;

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  function drawScope() {
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Phosphor Grid Lines
    ctx.strokeStyle = 'rgba(22, 216, 232, 0.08)';
    ctx.lineWidth = 1;

    const gridSize = 30;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Center Reference Reticle
    ctx.strokeStyle = 'rgba(22, 216, 232, 0.2)';
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // 2. CH1: PWM Digital Square Wave (Cyan)
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#16d8e8';
    ctx.strokeStyle = '#44f0ff';
    ctx.lineWidth = 2.2;
    ctx.beginPath();

    const period = 70;
    const duty = 0.55;
    const highY = height * 0.28;
    const lowY = height * 0.72;

    for (let x = 0; x <= width; x += 2) {
      const phase = (x + offset) % period;
      const isHigh = phase < period * duty;
      const targetY = isHigh ? highY : lowY;

      // Small analog overshoot / rise-time rounding simulation
      if (x === 0) {
        ctx.moveTo(x, targetY);
      } else {
        ctx.lineTo(x, targetY);
      }
    }
    ctx.stroke();

    // 3. CH2: Fast SPI / Packet Data Burst (Neon Green)
    ctx.shadowColor = '#10f0a0';
    ctx.strokeStyle = '#10f0a0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();

    const ch2High = height * 0.42;
    const ch2Low = height * 0.62;
    const packetPeriod = 24;

    for (let x = 0; x <= width; x += 2) {
      // Pseudo-random bitstream repeating in sync
      const bitIndex = Math.floor((x + offset * 1.5) / packetPeriod);
      const isBitHigh = ((bitIndex * 17 + 7) % 11) > 4;
      const yVal = isBitHigh ? ch2High : ch2Low;

      if (x === 0) ctx.moveTo(x, yVal);
      else ctx.lineTo(x, yVal);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    offset += 1.8;
    requestAnimationFrame(drawScope);
  }

  drawScope();
}

/* ==========================================================================
   7. Futuristic Text Scramble / Decoder Effect
   ========================================================================== */
function initTextScramble() {
  const chars = '01#%$&*/[]<>~+=!XYZCCL';
  const elements = document.querySelectorAll('[data-scramble]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.scrambled) {
        entry.target.dataset.scrambled = 'true';
        scrambleElement(entry.target);
      }
    });
  }, { threshold: 0.25 });

  elements.forEach(el => observer.observe(el));

  function scrambleElement(el) {
    const originalText = el.getAttribute('data-scramble');
    const spanTag = el.querySelector('span');
    const spanText = spanTag ? spanTag.textContent : '';

    let iteration = 0;
    const maxIterations = 20;

    const interval = setInterval(() => {
      iteration++;

      if (iteration >= maxIterations) {
        clearInterval(interval);
        return; // Retains original HTML
      }

      // Briefly shuffle preview
      if (spanTag) {
        spanTag.textContent = spanText.split('').map((c, i) => {
          if (c === ' ') return ' ';
          if (i < (iteration / maxIterations) * spanText.length) return spanText[i];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');
      }
    }, 45);
  }
}
