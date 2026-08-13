// HH GOA 2026 EDITORIAL ID CARD GENERATOR — FRONTEND LOGIC

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const canvas = document.getElementById('idCardCanvas');
  const ctx = canvas.getContext('2d');

  const userNameInput = document.getElementById('userName');
  const userStackInput = document.getElementById('userStack');
  const twitterHandleInput = document.getElementById('twitterHandle');
  const instaHandleInput = document.getElementById('instaHandle');

  const photoInput = document.getElementById('photoInput');
  const dropzone = document.getElementById('dropzone');
  const previewBadge = document.getElementById('previewBadge');
  const thumbImg = document.getElementById('thumbImg');
  const thumbName = document.getElementById('thumbName');
  const btnRemovePhoto = document.getElementById('btnRemovePhoto');

  const classIcon = document.getElementById('classIcon');
  const classTitle = document.getElementById('classTitle');
  const canvasLoader = document.getElementById('canvasLoader');

  const btnDownload = document.getElementById('btnDownload');
  const btnShareX = document.getElementById('btnShareX');
  const galleryGrid = document.getElementById('galleryGrid');

  const stackCounter = document.getElementById('stackCounter');
  const aiPillButtons = document.querySelectorAll('.ai-pill');

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeToggleIcon = document.getElementById('themeToggleIcon');

  // Application State
  let userImage = null;
  let selectedStacks = ['OpenAI', 'LangChain', 'CUDA'];

  let currentBadgeData = {
    userName: 'Satoshi Nakamoto',
    techStack: 'OpenAI • LangChain • CUDA',
    twitterHandle: 'satoshi',
    instaHandle: 'satoshi',
    builderClass: {
      id: 4,
      title: 'AI Alchemist',
      icon: '⚡',
      color: '#FF007F'
    },
    serialNumber: 'HHG-2026-0042'
  };

  initApp();

  async function initApp() {
    setupThemeToggle();
    setupPills();
    setupEventListeners();
    initSmoothAppleHello();
    await fetchBuilderClassAndGenerate();
    await loadGallery();
  }

  // -------------------------------------------------------------------------
  // 60FPS BUTTER-SMOOTH APPLE HELLO SVG ANIMATOR (ZERO-LAG REQUESTANIMATIONFRAME)
  // -------------------------------------------------------------------------
  function initSmoothAppleHello() {
    const paths = document.querySelectorAll('.apple-hello-svg path');
    if (!paths || paths.length === 0) return;

    // Calculate exact stroke length for every path segment
    const pathData = Array.from(paths).map(path => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = length;
      path.style.opacity = '1';
      return { path, length };
    });

    let startTime = null;
    const duration = 2400; // 2.4s smooth stroke draw

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth Ease-Out-Cubic curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      pathData.forEach(({ path, length }, index) => {
        // Stagger stroke drawing per path line
        const delay = (index / pathData.length) * 0.4;
        const normalized = Math.max(0, Math.min((easeProgress - delay) / (1 - delay), 1));
        path.style.strokeDashoffset = length * (1 - normalized);
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Pause then smoothly restart loop
        setTimeout(() => {
          startTime = null;
          requestAnimationFrame(animate);
        }, 1800);
      }
    }

    requestAnimationFrame(animate);
  }

  function setupThemeToggle() {
    if (!themeToggleBtn) return;
    themeToggleBtn.addEventListener('click', () => {
      if (document.body.classList.contains('theme-dark')) {
        document.body.classList.remove('theme-dark');
        document.body.classList.add('theme-light');
        if (themeToggleIcon) themeToggleIcon.textContent = '☀️';
      } else {
        document.body.classList.remove('theme-light');
        document.body.classList.add('theme-dark');
        if (themeToggleIcon) themeToggleIcon.textContent = '🌙';
      }
    });
  }

  function setupPills() {
    updateStackCounter();

    aiPillButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const stackName = btn.getAttribute('data-stack');
        if (selectedStacks.includes(stackName)) {
          selectedStacks = selectedStacks.filter(s => s !== stackName);
          btn.classList.remove('active');
        } else {
          if (selectedStacks.length < 3) {
            selectedStacks.push(stackName);
            btn.classList.add('active');
          }
        }
        updateStackCounter();
        userStackInput.value = selectedStacks.join(' • ');
        currentBadgeData.techStack = userStackInput.value;
        drawCanvas();
      });
    });
  }

  function updateStackCounter() {
    if (stackCounter) {
      stackCounter.textContent = `${selectedStacks.length}/3`;
    }
  }

  function setupEventListeners() {
    let debounceTimer;
    const triggerUpdate = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        currentBadgeData.userName = userNameInput.value.trim() || 'Hacker Name';
        currentBadgeData.techStack = userStackInput.value.trim() || 'AI Stack';
        currentBadgeData.twitterHandle = (twitterHandleInput ? twitterHandleInput.value.trim() : '') || 'satoshi';
        currentBadgeData.instaHandle = (instaHandleInput ? instaHandleInput.value.trim() : '') || 'satoshi';
        drawCanvas();
      }, 200);
    };

    userNameInput.addEventListener('input', triggerUpdate);
    userStackInput.addEventListener('input', () => {
      const manualStacks = userStackInput.value.split('•').map(s => s.trim()).filter(Boolean);
      aiPillButtons.forEach(btn => {
        const val = btn.getAttribute('data-stack');
        if (manualStacks.includes(val)) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
      selectedStacks = manualStacks.slice(0, 3);
      updateStackCounter();
      triggerUpdate();
    });

    if (twitterHandleInput) twitterHandleInput.addEventListener('input', triggerUpdate);
    if (instaHandleInput) instaHandleInput.addEventListener('input', triggerUpdate);

    userNameInput.addEventListener('change', fetchBuilderClassAndGenerate);

    // Photo Upload Handlers
    photoInput.addEventListener('change', handleFileSelect);

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        photoInput.files = e.dataTransfer.files;
        handleFileSelect();
      }
    });

    btnRemovePhoto.addEventListener('click', (e) => {
      e.stopPropagation();
      userImage = null;
      photoInput.value = '';
      previewBadge.classList.add('hidden');
      document.getElementById('dropzoneContent').classList.remove('hidden');
      drawCanvas();
    });

    // Button Actions
    btnDownload.addEventListener('click', downloadCanvasImage);
    btnShareX.addEventListener('click', shareToXIntent);
  }

  function handleFileSelect() {
    const file = photoInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        userImage = img;
        thumbImg.src = e.target.result;
        thumbName.textContent = file.name;
        document.getElementById('dropzoneContent').classList.add('hidden');
        previewBadge.classList.remove('hidden');
        drawCanvas();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Fetch backend API to assign Builder Class & store in database
  async function fetchBuilderClassAndGenerate() {
    const name = userNameInput.value.trim();
    const stack = userStackInput.value.trim();
    if (!name || !stack) return;

    canvasLoader.classList.remove('hidden');

    try {
      const res = await fetch('/api/badges/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, techStack: stack })
      });

      const data = await res.json();
      if (data.success && data.badge) {
        currentBadgeData.builderClass = data.badge.builderClass;
        currentBadgeData.serialNumber = data.badge.serialNumber;
        currentBadgeData.userName = name;
        currentBadgeData.techStack = stack;

        // Update UI
        classIcon.textContent = data.badge.builderClass.icon;
        classTitle.textContent = data.badge.builderClass.title;
        classTitle.style.color = data.badge.builderClass.color || '#116839';
      }
    } catch (err) {
      console.warn('API error, falling back to builder class:', err);
    } finally {
      canvasLoader.classList.add('hidden');
      drawCanvas();
    }
  }

  // Load Wall of Fame Gallery
  async function loadGallery() {
    if (!galleryGrid) return;
    try {
      const res = await fetch('/api/badges/gallery');
      const data = await res.json();
      if (data.success && data.gallery && data.gallery.length > 0) {
        galleryGrid.innerHTML = data.gallery.map(item => `
          <div class="gallery-card">
            <div class="gallery-card-top">
              <span class="gallery-user-name">${escapeHtml(item.user_name)}</span>
              <span class="gallery-class-tag">${item.class_icon} ${escapeHtml(item.class_title)}</span>
            </div>
            <div class="gallery-stack">${escapeHtml(item.tech_stack)}</div>
            <div class="gallery-card-bottom">
              <span>HH GOA 2026</span>
              <span>VERIFIED BUILDER</span>
            </div>
          </div>
        `).join('');
      } else {
        galleryGrid.innerHTML = `
          <div class="gallery-card">
            <div class="gallery-card-top">
              <span class="gallery-user-name">Alex Rivera</span>
              <span class="gallery-class-tag">🧙‍♂️ Code Wizard</span>
            </div>
            <div class="gallery-stack">OpenAI • LangChain • PyTorch</div>
            <div class="gallery-card-bottom"><span>HH GOA 2026</span><span>VERIFIED BUILDER</span></div>
          </div>
          <div class="gallery-card">
            <div class="gallery-card-top">
              <span class="gallery-user-name">Maya Patel</span>
              <span class="gallery-class-tag">⚡ AI Alchemist</span>
            </div>
            <div class="gallery-stack">LlamaIndex • VectorDB • CUDA</div>
            <div class="gallery-card-bottom"><span>HH GOA 2026</span><span>VERIFIED BUILDER</span></div>
          </div>
          <div class="gallery-card">
            <div class="gallery-card-top">
              <span class="gallery-user-name">David Chen</span>
              <span class="gallery-class-tag">🛡️ Data Paladin</span>
            </div>
            <div class="gallery-stack">FastAPI • HuggingFace • Pandas</div>
            <div class="gallery-card-bottom"><span>HH GOA 2026</span><span>VERIFIED BUILDER</span></div>
          </div>
          <div class="gallery-card">
            <div class="gallery-card-top">
              <span class="gallery-user-name">Sarah Jenkins</span>
              <span class="gallery-class-tag">🎨 Pixel Pusher</span>
            </div>
            <div class="gallery-stack">TensorFlow • React • OpenAI</div>
            <div class="gallery-card-bottom"><span>HH GOA 2026</span><span>VERIFIED BUILDER</span></div>
          </div>
        `;
      }
    } catch (e) {
      console.warn('Gallery load error:', e);
    }
  }

  // =========================================================================
  // HTML5 CANVAS COMPOSITING ENGINE (HH GOA BRANDING & AI EXTENSIONS)
  // Resolution: 1080 x 1080 High-DPI Sharp Output
  // =========================================================================
  function drawCanvas() {
    const W = canvas.width;  // 1080
    const H = canvas.height; // 1080

    // 1. Background: Warm Off-White (#F5F3EF) with Editorial Watermark & Grid
    ctx.fillStyle = '#F5F3EF';
    ctx.fillRect(0, 0, W, H);

    // Grid pattern
    ctx.strokeStyle = 'rgba(214, 211, 203, 0.4)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < W; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Outer framing border
    ctx.strokeStyle = '#171717';
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, W - 16, H - 16);

    // Header Branding Bar
    ctx.fillStyle = '#171717';
    ctx.fillRect(40, 40, W - 80, 70);

    ctx.fillStyle = '#F5F3EF';
    ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('HH GOA 2026', 70, 82);

    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(245, 243, 239, 0.7)';
    ctx.textAlign = 'right';
    ctx.fillText('OFFICIAL HACKER HOUSE ID PASS', W - 70, 82);
    ctx.textAlign = 'left';

    // 2. Circular Avatar Parameters
    const cx = W / 2;       // 540
    const cy = 410;         // Center Y
    const radius = 240;     // Radius of circular avatar

    // A. Dark Green Background Base Circle (#116839)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#116839';
    ctx.fill();

    // B. Auto-Crop User Photo into Center of Green Circle (object-fit: cover)
    if (userImage) {
      ctx.clip(); // Clip drawing to the 240px circle

      const imgW = userImage.naturalWidth || userImage.width;
      const imgH = userImage.naturalHeight || userImage.height;

      const diameter = radius * 2;
      const scale = Math.max(diameter / imgW, diameter / imgH);
      const renderW = imgW * scale;
      const renderH = imgH * scale;
      const offsetX = cx - renderW / 2;
      const offsetY = cy - renderH / 2;

      ctx.drawImage(userImage, offsetX, offsetY, renderW, renderH);
    } else {
      ctx.clip();
      ctx.fillStyle = '#164a38';
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // Draw stylized head & shoulders silhouette
      ctx.fillStyle = 'rgba(245, 243, 239, 0.25)';
      ctx.beginPath();
      ctx.arc(cx, cy - 40, 70, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy + 180, 140, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // C. Dashed Magenta Border (#FF007F)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
    ctx.setLineDash([18, 14]);
    ctx.strokeStyle = '#FF007F';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();

    // D. Yellow Palm Tree Pin (#F6D040)
    const pinAngle = -Math.PI / 4;
    const pinX = cx + (radius + 4) * Math.cos(pinAngle);
    const pinY = cy + (radius + 4) * Math.sin(pinAngle);
    const pinRadius = 38;

    ctx.save();
    ctx.beginPath();
    ctx.arc(pinX, pinY, pinRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#F6D040';
    ctx.fill();
    ctx.strokeStyle = '#171717';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.translate(pinX, pinY);
    ctx.strokeStyle = '#171717';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(0, 16);
    ctx.lineTo(0, -2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(-12, -10, -16, -2);
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(12, -10, 16, -2);
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(-10, -18, -4, -20);
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(10, -18, 4, -20);
    ctx.stroke();
    ctx.restore();

    // 3. Digital "Builder ID" Badge Overlay
    const badgeX = 80;
    const badgeY = 670;
    const badgeW = W - 160; // 920px wide
    const badgeH = 340;

    ctx.save();
    ctx.fillStyle = '#FAF9F6';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.12)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 24);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#171717';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // Green Accent Bar on left edge
    ctx.fillStyle = '#116839';
    drawRoundedRect(ctx, badgeX + 16, badgeY + 16, 8, badgeH - 32, 4);
    ctx.fill();

    // User Name Typography (Bold, 44px)
    ctx.fillStyle = '#171717';
    ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(currentBadgeData.userName, badgeX + 44, badgeY + 68);

    // Assigned Builder Class Pill (e.g. ⚡ AI Alchemist)
    const cls = currentBadgeData.builderClass;
    const classText = `${cls.icon} ${cls.title.toUpperCase()}`;

    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    const pillWidth = ctx.measureText(classText).width + 36;

    ctx.fillStyle = cls.color || '#FF007F';
    drawRoundedRect(ctx, badgeX + 44, badgeY + 92, pillWidth, 36, 18);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(classText, badgeX + 62, badgeY + 116);

    // Tech Stack Monospace Details
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = '#8B877F';
    ctx.fillText('STACK:', badgeX + 44, badgeY + 172);

    ctx.fillStyle = '#171717';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(currentBadgeData.techStack, badgeX + 130, badgeY + 172);

    // Divider Line
    ctx.strokeStyle = '#D6D3CB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(badgeX + 44, badgeY + 204);
    ctx.lineTo(badgeX + badgeW - 200, badgeY + 204);
    ctx.stroke();

    // Bottom Metadata Footer on Badge with Social Handle & ID
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillStyle = '#8B877F';
    ctx.fillText(`ID: ${currentBadgeData.serialNumber}`, badgeX + 44, badgeY + 236);

    const handleText = `@${currentBadgeData.twitterHandle || 'satoshi'}`;
    ctx.fillText(`X: ${handleText}`, badgeX + 280, badgeY + 236);

    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#116839';
    ctx.fillText('VERIFIED PARTICIPANT • 2026', badgeX + 44, badgeY + 286);

    // QR Code Graphic on Bottom Right of Badge Card
    drawQRCodeGraphic(ctx, badgeX + badgeW - 160, badgeY + 180, 120, 120);
  }

  function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawQRCodeGraphic(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = '#171717';
    ctx.fillRect(x, y, w, h);

    ctx.fillStyle = '#FAF9F6';
    const size = w / 6;

    ctx.fillRect(x + 8, y + 8, size * 1.5, size * 1.5);
    ctx.fillRect(x + w - 8 - size * 1.5, y + 8, size * 1.5, size * 1.5);
    ctx.fillRect(x + 8, y + h - 8 - size * 1.5, size * 1.5, size * 1.5);

    ctx.fillRect(x + size * 2.5, y + size * 1.2, size, size);
    ctx.fillRect(x + size * 1.5, y + size * 3.5, size * 1.2, size * 1.2);
    ctx.fillRect(x + size * 3.5, y + size * 3.5, size * 1.5, size * 1.2);
    ctx.fillRect(x + size * 3.2, y + size * 2.2, size, size);

    ctx.restore();
  }

  function downloadCanvasImage() {
    const link = document.createElement('a');
    const safeName = (currentBadgeData.userName || 'Builder').replace(/[^a-z0-9]/gi, '_');
    link.download = `HH_Goa_2026_ID_${safeName}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  }

  function shareToXIntent() {
    const cls = currentBadgeData.builderClass;
    const handle = currentBadgeData.twitterHandle ? `@${currentBadgeData.twitterHandle}` : '';
    const tweetText = `Just generated my official HH Goa 2026 Builder Pass! ${handle}\nAssigned Class: ${cls.icon} ${cls.title}\nStack: ${currentBadgeData.techStack}\n\nReady to build in Goa! 🌴🚀\n\n#FrameInGoa #HHGoa2026`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(shareUrl, '_blank');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
});
