/*
  BRZA — Cinematic Scrollytelling Product Engine
  HTML5 Canvas 120-frame scroll-controlled product visualizer
  Supports real image sequences (1.webp to 120.webp) with a fallback
  high-fidelity procedural 3D luxury jewelry renderer.
*/

(function () {
  const TOTAL_FRAMES = 120;

  const CATEGORY_DATA = {
    rings: {
      id: "1",
      name: "The Celestia Solitaire Ring",
      category: "Rings",
      price: "Rs. 6,850",
      link: "product.html?id=1",
      baseFolder: "images/sequences/rings/",
      narratives: [
        { progress: [0.00, 0.25], chapter: "01 / PURITY OF FORM", title: "Sculpted in 18k Gold Vermeil", text: "Balanced knife-edge geometry crafted from recycled sterling silver and triple-layered in rich 18k gold." },
        { progress: [0.25, 0.50], chapter: "02 / PRECISION SETTING", title: "Flawless Four-Prong Claw", text: "Engineered to elevate the brilliant-cut stone, welcoming light from 360 degrees to maximize optical fire." },
        { progress: [0.50, 0.75], chapter: "03 / ATELIER POLISH", title: "Hand-Mirrored Finish", text: "Buffed by master polishers to an incandescent gleam that glides silkily across the finger." },
        { progress: [0.75, 1.00], chapter: "04 / TIMELESS RADIANCE", title: "Your Everyday Solitaire", text: "Substantial in weight, understated in presence. Made to celebrate moments large and quiet alike." }
      ]
    },
    necklaces: {
      id: "2",
      name: "The Sol Medallion Pendant",
      category: "Necklaces",
      price: "Rs. 4,950",
      link: "product.html?id=2",
      baseFolder: "images/sequences/necklaces/",
      narratives: [
        { progress: [0.00, 0.25], chapter: "01 / SOLAR ARCHITECTURE", title: "The Celestial Medallion", text: "A coin-pendant motif inspired by ancient Mediterranean coinage, reimagined with contemporary minimal lines." },
        { progress: [0.25, 0.50], chapter: "02 / TACTILE TEXTURE", title: "Brushed Satin & Diamond-Cut Edge", text: "Micro-grooved concentric brushing contrasted with high-polish bevels catches low evening light." },
        { progress: [0.50, 0.75], chapter: "03 / FLUID ARTICULATION", title: "The 18k Wheat Chain", text: "Engineered with interlocking diamond-cut links that drape effortlessly without kinking or twisting." },
        { progress: [0.75, 1.00], chapter: "04 / SIGNATURE EMBLEM", title: "The BRZA Lotus Mark", text: "Reverse side hallmarked with our bespoke three-petal gold lotus emblem of authenticity." }
      ]
    },
    earrings: {
      id: "3",
      name: "Sculpted Gold Hoops",
      category: "Earrings",
      price: "Rs. 3,450",
      link: "product.html?id=3",
      baseFolder: "images/sequences/earrings/",
      narratives: [
        { progress: [0.00, 0.25], chapter: "01 / SCULPTURAL SILHOUETTE", title: "The Organic Taper", text: "Fluidly expanding from a slender click-top hinge into a bold, light-catching teardrop curve." },
        { progress: [0.25, 0.50], chapter: "02 / ZERO EAR DRAG", title: "Featherlight Hollow Core", text: "Electroformed interior ensures an imposing presence with barely-there weight for effortless all-day wear." },
        { progress: [0.50, 0.75], chapter: "03 / DERMATOLOGICAL COMFORT", title: "Titanium Surgical Posts", text: "Hypoallergenic surgical posts ensure zero irritation, even for the most sensitive ears." },
        { progress: [0.75, 1.00], chapter: "04 / QUIET CONFIDENCE", title: "The Modern Essential", text: "The definitive hoop that transitions seamlessly from tailored boardroom meetings to intimate dinners." }
      ]
    }
  };

  class ScrollytellingEngine {
    constructor() {
      this.container = document.getElementById("scrolly-section");
      this.canvas = document.getElementById("scrolly-canvas");
      if (!this.container || !this.canvas) return;

      this.ctx = this.canvas.getContext("2d");
      this.currentCategory = "rings";
      this.currentFrame = 1;
      this.targetFrame = 1;
      this.scrollProgress = 0;
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartFrame = 1;
      this.images = {};
      this.sequenceAvailable = {};

      this.particles = [];
      this.initParticles();

      this.setupDOM();
      this.setupResize();
      this.setupCategoryTabs();
      this.setupInteractivity();
      this.setupScrollObserver();
      this.loadCategoryFrames(this.currentCategory);
      this.animate();
    }

    initParticles() {
      this.particles = [];
      for (let i = 0; i < 35; i++) {
        this.particles.push({
          x: Math.random(),
          y: Math.random(),
          size: Math.random() * 2 + 0.8,
          speed: Math.random() * 0.0006 + 0.0002,
          opacity: Math.random() * 0.6 + 0.2,
          pulse: Math.random() * Math.PI * 2
        });
      }
    }

    setupDOM() {
      this.frameCounter = document.getElementById("scrolly-frame-count");
      this.progressBar = document.getElementById("scrolly-progress-fill");
      this.badgeCat = document.getElementById("scrolly-badge-cat");
      this.productTitle = document.getElementById("scrolly-product-title");
      this.productPrice = document.getElementById("scrolly-product-price");
      this.productLink = document.getElementById("scrolly-product-link");
      this.narrativeContainer = document.getElementById("scrolly-narrative");
    }

    setupResize() {
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.scale(dpr, dpr);
        this.width = rect.width;
        this.height = rect.height;
        this.renderFrame(this.currentFrame);
      };
      window.addEventListener("resize", resize);
      resize();
    }

    setupCategoryTabs() {
      const tabs = document.querySelectorAll("[data-scrolly-cat]");
      tabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
          e.preventDefault();
          const cat = tab.getAttribute("data-scrolly-cat");
          if (cat === this.currentCategory) return;
          this.switchCategory(cat);
        });
      });

      document.querySelectorAll("[data-scrolly-direction]").forEach(button => {
        button.addEventListener("click", () => {
          const categories = Object.keys(CATEGORY_DATA);
          const currentIndex = categories.indexOf(this.currentCategory);
          const direction = Number(button.getAttribute("data-scrolly-direction"));
          const nextIndex = (currentIndex + direction + categories.length) % categories.length;
          this.switchCategory(categories[nextIndex]);
        });
      });
    }

    switchCategory(categoryKey) {
      const data = CATEGORY_DATA[categoryKey];
      if (!data) return;

      this.currentCategory = categoryKey;
      document.querySelectorAll("[data-scrolly-cat]").forEach(tab => {
        const selected = tab.getAttribute("data-scrolly-cat") === categoryKey;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
      });

      if (this.productTitle) this.productTitle.textContent = data.name;
      if (this.productPrice) this.productPrice.textContent = data.price;
      if (this.productLink) this.productLink.href = data.link;

      this.loadCategoryFrames(categoryKey);
      this.updateNarrative(this.scrollProgress);
      this.renderFrame(this.currentFrame);
    }

    loadCategoryFrames(categoryKey) {
      if (this.images[categoryKey]) return; // already loaded or attempted
      this.images[categoryKey] = [];
      const data = CATEGORY_DATA[categoryKey];

      if (categoryKey === "rings") {
        const probe = new Image();
        probe.src = `images/hero-frames/ezgif-frame-001.jpg`;
        probe.onload = () => {
          this.sequenceAvailable[categoryKey] = true;
          this.images[categoryKey][1] = probe;
          for (let i = 2; i <= 97; i++) {
            const img = new Image();
            img.src = `images/hero-frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
            this.images[categoryKey][i] = img;
          }
        };
        probe.onerror = () => {
          this.sequenceAvailable[categoryKey] = false;
        };
        return;
      }

      // Probe frame 1
      const probe = new Image();
      probe.src = `${data.baseFolder}1.webp`;
      probe.onload = () => {
        this.sequenceAvailable[categoryKey] = true;
        this.images[categoryKey][1] = probe;
        // progressively load remaining
        for (let i = 2; i <= TOTAL_FRAMES; i++) {
          const img = new Image();
          img.src = `${data.baseFolder}${i}.webp`;
          this.images[categoryKey][i] = img;
        }
      };
      probe.onerror = () => {
        // Fallback to high-end procedural luxury 3D rendering
        this.sequenceAvailable[categoryKey] = false;
      };
    }

    setupInteractivity() {
      // Touch and mouse drag for 360 degree manual inspection
      const onStart = (clientX) => {
        this.isDragging = true;
        this.dragStartX = clientX;
        this.dragStartFrame = this.currentFrame;
      };

      const onMove = (clientX) => {
        if (!this.isDragging) return;
        const deltaX = clientX - this.dragStartX;
        const frameOffset = Math.round((deltaX / this.width) * TOTAL_FRAMES * 1.5);
        let frame = (this.dragStartFrame - frameOffset) % TOTAL_FRAMES;
        if (frame <= 0) frame += TOTAL_FRAMES;
        this.targetFrame = frame;
      };

      const onEnd = () => {
        this.isDragging = false;
      };

      this.canvas.addEventListener("mousedown", (e) => onStart(e.clientX));
      window.addEventListener("mousemove", (e) => onMove(e.clientX));
      window.addEventListener("mouseup", onEnd);

      this.canvas.addEventListener("touchstart", (e) => onStart(e.touches[0].clientX), { passive: true });
      window.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX), { passive: true });
      window.addEventListener("touchend", onEnd);
    }

    setupScrollObserver() {
      const updateScroll = () => {
        if (!this.container) return;
        const rect = this.container.getBoundingClientRect();
        const totalScrollable = this.container.offsetHeight - window.innerHeight;
        if (totalScrollable <= 0) return;

        const scrolled = -rect.top;
        let progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
        this.scrollProgress = progress;

        if (!this.isDragging) {
          const frameIndex = Math.min(TOTAL_FRAMES, Math.max(1, Math.floor(progress * (TOTAL_FRAMES - 1)) + 1));
          this.targetFrame = frameIndex;
        }

        this.updateNarrative(progress);
        if (this.progressBar) {
          this.progressBar.style.width = `${(progress * 100).toFixed(1)}%`;
        }
      };

      window.addEventListener("scroll", updateScroll, { passive: true });
      updateScroll();
    }

    updateNarrative(progress) {
      if (!this.narrativeContainer) return;
      const data = CATEGORY_DATA[this.currentCategory];
      if (!data) return;

      const active = data.narratives.find(n => progress >= n.progress[0] && progress <= n.progress[1]) || data.narratives[0];

      const html = `
        <div class="narrative-card">
          <span class="narrative-chapter">${active.chapter}</span>
          <h3 class="narrative-title">${active.title}</h3>
          <p class="narrative-text">${active.text}</p>
        </div>
      `;
      if (this.narrativeContainer.dataset.activeTitle !== active.title) {
        this.narrativeContainer.innerHTML = html;
        this.narrativeContainer.dataset.activeTitle = active.title;
        this.narrativeContainer.classList.remove("fade-in");
        void this.narrativeContainer.offsetWidth; // trigger reflow
        this.narrativeContainer.classList.add("fade-in");
      }
    }

    animate() {
      // Smooth frame easing
      const diff = this.targetFrame - this.currentFrame;
      if (Math.abs(diff) > 0.1) {
        this.currentFrame += diff * 0.18;
      } else {
        this.currentFrame = this.targetFrame;
      }

      const displayFrame = Math.round(this.currentFrame);
      if (this.frameCounter) {
        this.frameCounter.textContent = `FRAME ${String(displayFrame).padStart(3, "0")} / 120`;
      }

      this.renderFrame(displayFrame);
      requestAnimationFrame(() => this.animate());
    }

    renderFrame(frameNumber) {
      if (!this.ctx || !this.width || !this.height) return;
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      ctx.clearRect(0, 0, w, h);

      // 1. Quiet studio background keeps the piece in focus.
      ctx.fillStyle = "#eee6dc";
      ctx.fillRect(0, 0, w, h);

      // 2. Ground contact shadow plane
      const shadowGrad = ctx.createRadialGradient(w * 0.5, h * 0.78, 10, w * 0.5, h * 0.78, w * 0.32);
      shadowGrad.addColorStop(0, "rgba(41, 35, 31, 0.35)");
      shadowGrad.addColorStop(0.4, "rgba(63, 22, 6, 0.14)");
      shadowGrad.addColorStop(1, "rgba(63, 22, 6, 0)");
      ctx.save();
      ctx.scale(1, 0.28);
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.arc(w * 0.5, (h * 0.78) / 0.28, w * 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Sequence Image OR High-Fidelity Procedural 3D Jewelry Render
      const frameIdx = (this.currentCategory === "rings" && this.sequenceAvailable["rings"])
        ? Math.min(97, Math.max(1, Math.round(((frameNumber - 1) / (TOTAL_FRAMES - 1)) * 96) + 1))
        : frameNumber;

      const hasImage = this.sequenceAvailable[this.currentCategory] &&
        this.images[this.currentCategory] &&
        this.images[this.currentCategory][frameIdx] &&
        this.images[this.currentCategory][frameIdx].complete &&
        this.images[this.currentCategory][frameIdx].naturalWidth !== 0;

      if (hasImage) {
        const img = this.images[this.currentCategory][frameIdx];
        const aspect = img.naturalWidth / img.naturalHeight;
        if (w / h < 0.8) {
          const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, w, h);
          ctx.clip();
          ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
          ctx.restore();
          return;
        }

        let dw = w * 0.9;
        let dh = dw / aspect;
        if (dh > h * 0.84) {
          dh = h * 0.84;
          dw = dh * aspect;
        }
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      } else {
        // Procedural 3D Luxury Jewellery Renderer
        this.renderProceduralJewelry(ctx, w, h, frameNumber);
      }
    }

    renderParticles(ctx, w, h) {
      const time = Date.now() * 0.001;
      ctx.save();
      for (let p of this.particles) {
        p.y -= p.speed;
        if (p.y < 0) p.y = 1;
        const currentOpacity = p.opacity * (0.6 + 0.4 * Math.sin(time + p.pulse));
        ctx.fillStyle = `rgba(184, 138, 80, ${currentOpacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    renderProceduralJewelry(ctx, w, h, frame) {
      const angle = ((frame - 1) / TOTAL_FRAMES) * Math.PI * 2;
      const cx = w * 0.5;
      const cy = h * 0.48;
      const size = Math.min(w, h) * 0.36;

      ctx.save();
      ctx.translate(cx, cy);

      if (this.currentCategory === "rings") {
        this.renderProceduralRing(ctx, size, angle);
      } else if (this.currentCategory === "necklaces") {
        this.renderProceduralNecklace(ctx, size, angle);
      } else {
        this.renderProceduralEarring(ctx, size, angle);
      }

      ctx.restore();
    }

    renderProceduralRing(ctx, r, angle) {
      const rotY = Math.sin(angle);
      const rotX = Math.cos(angle);

      // Gold Vermeil Metallic Shading Gradient
      const goldGrad = ctx.createLinearGradient(-r * 0.9, -r * 0.8, r * 0.9, r * 0.8);
      goldGrad.addColorStop(0.00, "#FEE789");
      goldGrad.addColorStop(0.20, "#ECB84A");
      goldGrad.addColorStop(0.45, "#C58A05");
      goldGrad.addColorStop(0.70, "#F4EFE7");
      goldGrad.addColorStop(0.85, "#B88A50");
      goldGrad.addColorStop(1.00, "#734F18");

      // Ring Band Geometry with 3D Elliptical Rotation
      ctx.save();
      ctx.rotate(angle * 0.15); // gentle tilt

      // Back band half
      ctx.lineWidth = r * 0.16;
      ctx.strokeStyle = "#8A6224";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.85, r * (0.45 + rotX * 0.2), 0, Math.PI, Math.PI * 2);
      ctx.stroke();

      // Front band half with metallic luster
      ctx.strokeStyle = goldGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.85, r * (0.45 + rotX * 0.2), 0, 0, Math.PI);
      ctx.stroke();

      // Center Solitaire Mount & Diamond Head
      const mountX = rotY * (r * 0.85);
      const mountY = -r * (0.45 + rotX * 0.2);

      // 4 Claw Prongs
      ctx.fillStyle = "#FEE789";
      for (let p = 0; p < 4; p++) {
        const prongAngle = (p * Math.PI) / 2 + angle;
        const px = mountX + Math.cos(prongAngle) * (r * 0.22);
        const py = mountY + Math.sin(prongAngle) * (r * 0.12) - r * 0.15;
        ctx.beginPath();
        ctx.arc(px, py, r * 0.04, 0, Math.PI * 2);
        ctx.fill();
      }

      // Brilliant Cut Diamond Facets
      const diamondY = mountY - r * 0.22;
      const diamondGrad = ctx.createRadialGradient(mountX, diamondY - r * 0.05, 2, mountX, diamondY, r * 0.35);
      diamondGrad.addColorStop(0, "#FFFFFF");
      diamondGrad.addColorStop(0.35, "rgba(240, 248, 255, 0.95)");
      diamondGrad.addColorStop(0.7, "rgba(200, 225, 255, 0.85)");
      diamondGrad.addColorStop(1, "rgba(160, 195, 240, 0.7)");

      ctx.fillStyle = diamondGrad;
      ctx.beginPath();
      // Faceted Diamond Silhouette
      const dSize = r * 0.32;
      ctx.moveTo(mountX, diamondY - dSize * 0.7); // table top
      ctx.lineTo(mountX + dSize * 0.65, diamondY - dSize * 0.25);
      ctx.lineTo(mountX + dSize * 0.45, diamondY + dSize * 0.55);
      ctx.lineTo(mountX, diamondY + dSize * 0.85); // culet bottom
      ctx.lineTo(mountX - dSize * 0.45, diamondY + dSize * 0.55);
      ctx.lineTo(mountX - dSize * 0.65, diamondY - dSize * 0.25);
      ctx.closePath();
      ctx.fill();

      // Facet Reflection Lines & Glint
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(mountX, diamondY - dSize * 0.7);
      ctx.lineTo(mountX, diamondY + dSize * 0.85);
      ctx.moveTo(mountX - dSize * 0.65, diamondY - dSize * 0.25);
      ctx.lineTo(mountX + dSize * 0.65, diamondY - dSize * 0.25);
      ctx.stroke();

      // Light Caustic Glint Sparkle
      const glintPulse = 0.5 + 0.5 * Math.sin(angle * 4);
      if (glintPulse > 0.4) {
        ctx.fillStyle = `rgba(255, 255, 255, ${glintPulse})`;
        ctx.beginPath();
        const gx = mountX - dSize * 0.2;
        const gy = diamondY - dSize * 0.3;
        ctx.arc(gx, gy, r * 0.06 * glintPulse, 0, Math.PI * 2);
        ctx.fill();

        // 4-point light star
        ctx.strokeStyle = `rgba(255, 255, 255, ${(glintPulse * 0.8).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gx - r * 0.15, gy); ctx.lineTo(gx + r * 0.15, gy);
        ctx.moveTo(gx, gy - r * 0.15); ctx.lineTo(gx, gy + r * 0.15);
        ctx.stroke();
      }

      ctx.restore();
    }

    renderProceduralNecklace(ctx, r, angle) {
      const rotY = Math.sin(angle);
      const rotX = Math.cos(angle);

      // Gold Wheat Chain Arc
      ctx.save();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(184, 138, 80, 0.7)";
      ctx.beginPath();
      ctx.moveTo(-r * 0.8, -r * 0.9);
      ctx.quadraticCurveTo(0, r * 0.4, r * 0.8, -r * 0.9);
      ctx.stroke();

      // Medallion Pendant hanging at center
      const pX = rotY * (r * 0.12);
      const pY = r * 0.35 + rotX * (r * 0.05);

      ctx.translate(pX, pY);
      ctx.rotate(angle * 0.5);

      // Bail Loop
      ctx.strokeStyle = "#FEE789";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.38, r * 0.06, r * 0.1, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 3D Medallion Coin with Gold Gradient
      const coinGrad = ctx.createRadialGradient(0, 0, r * 0.05, 0, 0, r * 0.36);
      coinGrad.addColorStop(0, "#FFF3B3");
      coinGrad.addColorStop(0.4, "#ECB84A");
      coinGrad.addColorStop(0.75, "#B88A50");
      coinGrad.addColorStop(1, "#543810");

      ctx.fillStyle = coinGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.38, r * (0.38 * Math.abs(Math.cos(angle)) + 0.08), 0, 0, Math.PI * 2);
      ctx.fill();

      // Sunburst Engraved Rays
      ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (r * 0.12), Math.sin(a) * (r * 0.12));
        ctx.lineTo(Math.cos(a) * (r * 0.3), Math.sin(a) * (r * 0.3));
        ctx.stroke();
      }

      // Center Flush Crystal
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.05, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    renderProceduralEarring(ctx, r, angle) {
      const rotY = Math.sin(angle);
      const rotX = Math.cos(angle);

      ctx.save();
      // Render Twin Sculpted Hoops
      for (let side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * (r * 0.45) + rotY * (r * 0.08), 0);
        ctx.rotate(angle * 0.4 * side);

        // Gold Shading Gradient
        const grad = ctx.createLinearGradient(-r * 0.3, -r * 0.5, r * 0.3, r * 0.5);
        grad.addColorStop(0.00, "#FEE789");
        grad.addColorStop(0.35, "#ECB84A");
        grad.addColorStop(0.65, "#C58A05");
        grad.addColorStop(1.00, "#543810");

        ctx.strokeStyle = grad;
        ctx.lineWidth = r * (0.16 + rotX * 0.04);
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.32, r * 0.48, 0, 0, Math.PI * 1.85);
        ctx.stroke();

        // Ear Post / Clasp Top
        ctx.fillStyle = "#FEE789";
        ctx.beginPath();
        ctx.arc(0, -r * 0.48, r * 0.04, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
      ctx.restore();
    }
  }

  // Auto-init when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => new ScrollytellingEngine());
  } else {
    new ScrollytellingEngine();
  }
})();
