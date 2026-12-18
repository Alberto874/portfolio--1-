/*
  ORBITAL RUN — a small canvas arcade game.
  The game demonstrates variables, arrays, objects, functions, loops,
  keyboard/touch input, collision checks, and updating the page.
*/
(function () {
  "use strict";

  const canvas = document.getElementById("orbit-canvas");
  if (!canvas || !canvas.getContext) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const WIDTH = 960;
  const HEIGHT = 460;
  const TARGET_SHARDS = 12;
  const ROUND_SECONDS = 60;
  const BEST_KEY = "orbitRunnerBestV1";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ui = {
    overlay: document.getElementById("game-overlay"),
    overlayTitle: document.getElementById("game-overlay-title"),
    overlayText: document.getElementById("game-overlay-text"),
    start: document.getElementById("game-start"),
    pause: document.getElementById("game-pause"),
    reset: document.getElementById("game-reset"),
    score: document.getElementById("game-score"),
    shards: document.getElementById("game-shards"),
    lives: document.getElementById("game-lives"),
    time: document.getElementById("game-time"),
    best: document.getElementById("game-best"),
    status: document.getElementById("game-status"),
    left: document.getElementById("game-left"),
    right: document.getElementById("game-right")
  };

  let state = "ready";
  let score = 0;
  let shardsCollected = 0;
  let lives = 3;
  let elapsed = 0;
  let player = { x: WIDTH / 2, y: HEIGHT - 66, radius: 18, speed: 470, invulnerable: 0 };
  let objects = [];
  let particles = [];
  let stars = [];
  let spawnClock = 0;
  let hazardClock = 0;
  let lastFrame = 0;
  let hudClock = 0;
  let animationId = 0;
  const held = { left: false, right: false };

  function readBest() {
    try {
      return Number(window.localStorage.getItem(BEST_KEY)) || 0;
    } catch (error) {
      return 0;
    }
  }

  let bestScore = readBest();

  function saveBest() {
    if (score <= bestScore) return;
    bestScore = score;
    try {
      window.localStorage.setItem(BEST_KEY, String(bestScore));
    } catch (error) {
      // The game still works when browser storage is unavailable.
    }
  }

  function buildStarfield() {
    stars = Array.from({ length: 92 }, function () {
      return {
        x: Math.random() * WIDTH,
        y: Math.random() * HEIGHT,
        radius: Math.random() * 1.7 + 0.35,
        depth: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2
      };
    });
  }

  function updateHud() {
    if (ui.score) ui.score.textContent = String(score).padStart(4, "0");
    if (ui.shards) ui.shards.textContent = String(shardsCollected).padStart(2, "0") + " / " + TARGET_SHARDS;
    if (ui.lives) ui.lives.textContent = String(lives) + " / 3";
    if (ui.time) ui.time.textContent = String(Math.max(0, Math.ceil(ROUND_SECONDS - elapsed))).padStart(2, "0");
    if (ui.best) ui.best.textContent = String(bestScore).padStart(4, "0");
  }

  function setStatus(message) {
    if (ui.status) ui.status.textContent = message;
  }

  function showOverlay(title, description, buttonText) {
    if (!ui.overlay) return;
    if (ui.overlayTitle) ui.overlayTitle.innerHTML = title;
    if (ui.overlayText) ui.overlayText.textContent = description;
    if (ui.start) ui.start.innerHTML = buttonText + ' <span aria-hidden="true">↗</span>';
    ui.overlay.hidden = false;
  }

  function hideOverlay() {
    if (ui.overlay) ui.overlay.hidden = true;
  }

  function resetGame() {
    score = 0;
    shardsCollected = 0;
    lives = 3;
    elapsed = 0;
    player = { x: WIDTH / 2, y: HEIGHT - 66, radius: 18, speed: 470, invulnerable: 0 };
    objects = [];
    particles = [];
    spawnClock = 0.35;
    hazardClock = 0.9;
    hudClock = 0;
    held.left = false;
    held.right = false;
    updateHud();
  }

  function startGame() {
    if (state === "paused") {
      state = "playing";
      hideOverlay();
      setStatus("MISSION RESUMED — KEEP DRIFTING");
      if (!animationId) {
        lastFrame = performance.now();
        animationId = window.requestAnimationFrame(gameLoop);
      }
      if (ui.pause) ui.pause.textContent = "Pause game";
      return;
    }

    resetGame();
    state = "playing";
    hideOverlay();
    setStatus("MISSION LIVE — COLLECT 12 ENERGY SHARDS");
    if (ui.pause) ui.pause.textContent = "Pause game";
    lastFrame = performance.now();
    if (!animationId) animationId = window.requestAnimationFrame(gameLoop);
  }

  function pauseGame() {
    if (state !== "playing") return;
    state = "paused";
    held.left = false;
    held.right = false;
    showOverlay("TAKE A<br><span class=\"gradient-word\">BREATHER.</span>", "Your run is paused. Pick up where you left off when you're ready.", "Resume mission");
    setStatus("MISSION PAUSED");
    if (ui.pause) ui.pause.textContent = "Resume game";
    drawScene(0);
    if (animationId) window.cancelAnimationFrame(animationId);
    animationId = 0;
  }

  function finishGame(won) {
    state = won ? "won" : "lost";
    held.left = false;
    held.right = false;
    if (won) score += Math.max(0, Math.ceil(ROUND_SECONDS - elapsed)) * 10;
    saveBest();
    updateHud();
    if (ui.pause) ui.pause.textContent = "Pause game";
    if (won) {
      showOverlay("YOU FOUND<br><span class=\"gradient-word\">YOUR ORBIT.</span>", "All 12 energy shards collected. Final score: " + score + ". That's a stellar run.", "Play again");
      setStatus("MISSION COMPLETE — NEW BESTS ARE SAVED ON THIS DEVICE");
      burst(player.x, player.y, "#D9FF66", 34);
    } else {
      showOverlay("THE COSMOS<br><span class=\"gradient-word\">WINS THIS ROUND.</span>", "Your run scored " + score + ". Reset your course and try another flight.", "Try again");
      setStatus("MISSION ENDED — GIVE IT ANOTHER GO");
    }
    drawScene(0);
  }

  function spawnObject(type) {
    const radius = type === "shard" ? 12 : 18 + Math.random() * 8;
    const baseSpeed = type === "shard" ? 185 : 205;
    objects.push({
      type: type,
      x: 44 + Math.random() * (WIDTH - 88),
      y: -radius - 8,
      radius: radius,
      speed: baseSpeed + Math.min(155, elapsed * 2.8) + Math.random() * 60,
      drift: (Math.random() - 0.5) * (type === "shard" ? 36 : 72),
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2.2
    });
  }

  function burst(x, y, color, amount) {
    const count = reducedMotion ? Math.min(8, amount) : amount;
    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 55 + Math.random() * 180;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.32 + Math.random() * 0.45,
        maxLife: 0.8,
        size: 2 + Math.random() * 3,
        color: color
      });
    }
  }

  function collides(first, second) {
    const dx = first.x - second.x;
    const dy = first.y - second.y;
    const safeDistance = first.radius + second.radius;
    return dx * dx + dy * dy < safeDistance * safeDistance;
  }

  function updateGame(delta) {
    elapsed += delta;
    if (held.left) player.x -= player.speed * delta;
    if (held.right) player.x += player.speed * delta;
    player.x = Math.max(34, Math.min(WIDTH - 34, player.x));
    player.invulnerable = Math.max(0, player.invulnerable - delta);

    spawnClock -= delta;
    hazardClock -= delta;
    if (spawnClock <= 0) {
      spawnObject("shard");
      spawnClock = Math.max(0.48, 0.92 - elapsed * 0.004) + Math.random() * 0.25;
    }
    if (hazardClock <= 0) {
      spawnObject("hazard");
      hazardClock = Math.max(0.58, 1.15 - elapsed * 0.005) + Math.random() * 0.35;
    }

    objects.forEach(function (object) {
      object.y += object.speed * delta;
      object.x += object.drift * delta;
      object.rotation += object.spin * delta;
    });

    for (let index = objects.length - 1; index >= 0; index -= 1) {
      const object = objects[index];
      if (object.y > HEIGHT + 40) {
        objects.splice(index, 1);
        continue;
      }
      if (collides(player, object)) {
        if (object.type === "shard") {
          shardsCollected += 1;
          score += 100;
          burst(object.x, object.y, "#6EF7E2", 14);
          objects.splice(index, 1);
          if (shardsCollected >= TARGET_SHARDS) {
            finishGame(true);
            return;
          }
        } else if (player.invulnerable <= 0) {
          lives -= 1;
          player.invulnerable = 1.2;
          burst(player.x, player.y, "#FF5CC8", 19);
          objects.splice(index, 1);
          if (lives <= 0) {
            finishGame(false);
            return;
          }
        }
      }
    }

    particles.forEach(function (particle) {
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vx *= 0.985;
      particle.vy *= 0.985;
      particle.life -= delta;
    });
    particles = particles.filter(function (particle) { return particle.life > 0; });

    if (ROUND_SECONDS - elapsed <= 0) {
      finishGame(false);
      return;
    }

    hudClock += delta;
    if (hudClock >= 0.08) {
      updateHud();
      hudClock = 0;
    }
  }

  function drawBackground(time) {
    const background = context.createLinearGradient(0, 0, 0, HEIGHT);
    background.addColorStop(0, "#111126");
    background.addColorStop(0.55, "#090916");
    background.addColorStop(1, "#171027");
    context.fillStyle = background;
    context.fillRect(0, 0, WIDTH, HEIGHT);

    const glow = context.createRadialGradient(WIDTH * 0.76, HEIGHT * 0.18, 8, WIDTH * 0.76, HEIGHT * 0.18, 330);
    glow.addColorStop(0, "rgba(255,92,200,0.17)");
    glow.addColorStop(1, "rgba(255,92,200,0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, WIDTH, HEIGHT);

    context.save();
    context.strokeStyle = "rgba(110,247,226,0.065)";
    context.lineWidth = 1;
    for (let x = 0; x <= WIDTH; x += 60) {
      context.beginPath(); context.moveTo(x, 0); context.lineTo(x, HEIGHT); context.stroke();
    }
    for (let y = 0; y <= HEIGHT; y += 60) {
      context.beginPath(); context.moveTo(0, y); context.lineTo(WIDTH, y); context.stroke();
    }
    context.restore();

    stars.forEach(function (star) {
      const twinkle = reducedMotion ? 0.55 : 0.28 + (Math.sin(time * 0.0015 + star.phase) + 1) * 0.22;
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle = "rgba(255,246,231," + twinkle.toFixed(2) + ")";
      context.fill();
    });

    // A distant ringed planet gives the playfield its own little universe.
    context.save();
    context.translate(790, 102);
    context.rotate(-0.28);
    context.strokeStyle = "rgba(110,247,226,0.48)";
    context.lineWidth = 3;
    context.beginPath(); context.ellipse(0, 0, 104, 31, 0, 0, Math.PI * 2); context.stroke();
    context.fillStyle = "rgba(255,92,200,0.92)";
    context.beginPath(); context.arc(0, 0, 37, 0, Math.PI * 2); context.fill();
    context.fillStyle = "rgba(255,246,231,0.3)";
    context.beginPath(); context.arc(-12, -13, 10, 0, Math.PI * 2); context.fill();
    context.restore();
  }

  function drawShard(object) {
    context.save();
    context.translate(object.x, object.y);
    context.rotate(object.rotation);
    context.shadowColor = "#6EF7E2";
    context.shadowBlur = 22;
    context.fillStyle = "#6EF7E2";
    context.beginPath();
    context.moveTo(0, -object.radius - 4);
    context.lineTo(object.radius * 0.75, 0);
    context.lineTo(0, object.radius + 4);
    context.lineTo(-object.radius * 0.75, 0);
    context.closePath();
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = "#FFF6E7";
    context.lineWidth = 1.6;
    context.stroke();
    context.restore();
  }

  function drawHazard(object) {
    context.save();
    context.translate(object.x, object.y);
    context.rotate(object.rotation);
    context.shadowColor = "rgba(255,92,200,0.75)";
    context.shadowBlur = 19;
    context.fillStyle = "#FF5CC8";
    context.strokeStyle = "#FFF6E7";
    context.lineWidth = 1.4;
    context.beginPath();
    for (let point = 0; point < 10; point += 1) {
      const angle = (Math.PI * 2 * point) / 10;
      const radius = point % 2 === 0 ? object.radius : object.radius * 0.72;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) context.moveTo(x, y); else context.lineTo(x, y);
    }
    context.closePath();
    context.fill();
    context.shadowBlur = 0;
    context.stroke();
    context.fillStyle = "#090916";
    context.beginPath(); context.arc(0, 0, object.radius * 0.32, 0, Math.PI * 2); context.fill();
    context.restore();
  }

  function drawPlayer(time) {
    if (player.invulnerable > 0 && Math.floor(time / 90) % 2 === 0) return;
    context.save();
    context.translate(player.x, player.y);
    const pulse = reducedMotion ? 1 : 0.86 + Math.sin(time * 0.008) * 0.08;
    context.scale(pulse, pulse);
    context.shadowColor = "#6EF7E2";
    context.shadowBlur = 25;
    context.fillStyle = "#6EF7E2";
    context.strokeStyle = "#FFF6E7";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, -23);
    context.lineTo(20, 18);
    context.lineTo(0, 11);
    context.lineTo(-20, 18);
    context.closePath();
    context.fill();
    context.shadowBlur = 0;
    context.stroke();
    context.fillStyle = "#FF5CC8";
    context.beginPath(); context.arc(0, 1, 5, 0, Math.PI * 2); context.fill();
    context.fillStyle = "#D9FF66";
    context.beginPath(); context.moveTo(-7, 17); context.lineTo(0, 31 + Math.random() * (reducedMotion ? 0 : 7)); context.lineTo(7, 17); context.closePath(); context.fill();
    context.restore();
  }

  function drawScene(time) {
    drawBackground(time);
    objects.forEach(function (object) {
      if (object.type === "shard") drawShard(object); else drawHazard(object);
    });
    particles.forEach(function (particle) {
      context.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      context.fillStyle = particle.color;
      context.beginPath(); context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2); context.fill();
    });
    context.globalAlpha = 1;
    drawPlayer(time);

    // Subtle floor guide makes the player's movement zone easy to read.
    context.strokeStyle = "rgba(110,247,226,0.18)";
    context.setLineDash([5, 12]);
    context.beginPath(); context.moveTo(28, HEIGHT - 35); context.lineTo(WIDTH - 28, HEIGHT - 35); context.stroke();
    context.setLineDash([]);
  }

  function gameLoop(time) {
    if (state !== "playing") {
      animationId = 0;
      return;
    }
    const delta = Math.min((time - lastFrame) / 1000 || 0, 0.035);
    lastFrame = time;
    updateGame(delta);
    drawScene(time);
    if (state === "playing") animationId = window.requestAnimationFrame(gameLoop);
    else animationId = 0;
  }

  function setDirection(direction, isDown) {
    if (direction === "left" || direction === "right") held[direction] = isDown;
  }

  function bindHoldButton(button, direction) {
    if (!button) return;
    button.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      setDirection(direction, true);
      if (button.setPointerCapture) button.setPointerCapture(event.pointerId);
    });
    ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"].forEach(function (eventName) {
      button.addEventListener(eventName, function () { setDirection(direction, false); });
    });
  }

  window.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    if (["arrowleft", "a"].includes(key)) {
      if (state === "playing") event.preventDefault();
      setDirection("left", true);
    }
    if (["arrowright", "d"].includes(key)) {
      if (state === "playing") event.preventDefault();
      setDirection("right", true);
    }
    if ((key === "p" || key === "escape") && state === "playing") pauseGame();
  });

  window.addEventListener("keyup", function (event) {
    const key = event.key.toLowerCase();
    if (["arrowleft", "a"].includes(key)) setDirection("left", false);
    if (["arrowright", "d"].includes(key)) setDirection("right", false);
  });

  if (ui.start) ui.start.addEventListener("click", startGame);
  if (ui.pause) ui.pause.addEventListener("click", function () {
    if (state === "playing") pauseGame(); else if (state === "paused") startGame();
  });
  if (ui.reset) ui.reset.addEventListener("click", function () {
    if (animationId) window.cancelAnimationFrame(animationId);
    animationId = 0;
    state = "ready";
    resetGame();
    showOverlay("READY TO<br><span class=\"gradient-word\">DRIFT?</span>", "Steer your glider, collect 12 energy shards, and avoid the pink drift mines. You have 3 shields and 60 seconds.", "Launch mission");
    setStatus("MISSION RESET — READY WHEN YOU ARE");
    if (ui.pause) ui.pause.textContent = "Pause game";
    drawScene(0);
  });

  bindHoldButton(ui.left, "left");
  bindHoldButton(ui.right, "right");
  window.addEventListener("blur", function () { if (state === "playing") pauseGame(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && state === "playing") pauseGame();
  });

  buildStarfield();
  resetGame();
  updateHud();
  drawScene(0);
})();
