/*
  BRZA — Cinematic Hero Canvas Animation Engine
  Plays the 97-frame HD luxury jewellery sequence (ezgif-frame-001.jpg to 097.jpg)
  with ping-pong playback, interactive scrubbing, and silky requestAnimationFrame rendering.
*/

(function () {
  const TOTAL_FRAMES = 97;
  const FRAME_PATH = "images/hero-frames/ezgif-frame-";

  class HeroAnimationPlayer {
    constructor() {
      this.canvas = document.getElementById("hero-animation-canvas");
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext("2d");
      this.frames = [];
      this.loadedCount = 0;
      this.currentFrame = 1;
      this.targetFrame = 1;
      this.direction = 1; // 1 for forward, -1 for reverse
      this.isPlaying = true;
      this.fps = 24;
      this.lastTime = 0;
      this.interval = 1000 / this.fps;
      this.isDragging = false;
      this.startX = 0;
      this.startFrame = 1;

      this.playBtn = document.getElementById("hero-play-toggle");
      this.statusBadge = document.getElementById("hero-anim-status");

      this.preloadFrames();
      this.setupControls();
      this.setupDrag();
      this.animate(0);
    }

    preloadFrames() {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const num = String(i).padStart(3, "0");
        img.src = `${FRAME_PATH}${num}.jpg`;
        img.onload = () => {
          this.loadedCount++;
          if (i === 1) {
            this.drawFrame(1);
          }
          if (this.loadedCount === TOTAL_FRAMES && this.statusBadge) {
            this.statusBadge.textContent = "Interactive 360°";
          }
        };
        this.frames[i] = img;
      }
    }

    setupControls() {
      if (this.playBtn) {
        this.playBtn.addEventListener("click", () => {
          this.isPlaying = !this.isPlaying;
          this.playBtn.innerHTML = this.isPlaying ? "<span>❚❚</span> Pause" : "<span>▶</span> Play";
        });
      }
    }

    setupDrag() {
      const start = (clientX) => {
        this.isDragging = true;
        this.startX = clientX;
        this.startFrame = Math.round(this.currentFrame);
      };

      const move = (clientX) => {
        if (!this.isDragging) return;
        const delta = clientX - this.startX;
        const rect = this.canvas.getBoundingClientRect();
        const frameOffset = Math.round((delta / rect.width) * TOTAL_FRAMES * 0.8);
        let target = (this.startFrame + frameOffset) % TOTAL_FRAMES;
        if (target <= 0) target += TOTAL_FRAMES;
        this.currentFrame = target;
        this.drawFrame(target);
      };

      const end = () => {
        this.isDragging = false;
      };

      this.canvas.addEventListener("mousedown", (e) => start(e.clientX));
      window.addEventListener("mousemove", (e) => move(e.clientX));
      window.addEventListener("mouseup", end);

      this.canvas.addEventListener("touchstart", (e) => start(e.touches[0].clientX), { passive: true });
      window.addEventListener("touchmove", (e) => move(e.touches[0].clientX), { passive: true });
      window.addEventListener("touchend", end);
    }

    animate(timestamp) {
      requestAnimationFrame((t) => this.animate(t));

      if (!this.isPlaying || this.isDragging) return;

      const elapsed = timestamp - this.lastTime;
      if (elapsed > this.interval) {
        this.lastTime = timestamp - (elapsed % this.interval);

        // Ping-pong playback for seamless loop
        this.currentFrame += this.direction;
        if (this.currentFrame >= TOTAL_FRAMES) {
          this.currentFrame = TOTAL_FRAMES;
          this.direction = -1;
        } else if (this.currentFrame <= 1) {
          this.currentFrame = 1;
          this.direction = 1;
        }

        this.drawFrame(Math.round(this.currentFrame));
      }
    }

    drawFrame(frameNumber) {
      const img = this.frames[frameNumber];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const w = this.canvas.width;
      const h = this.canvas.height;

      this.ctx.clearRect(0, 0, w, h);
      this.ctx.drawImage(img, 0, 0, w, h);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => new HeroAnimationPlayer());
  } else {
    new HeroAnimationPlayer();
  }
})();
