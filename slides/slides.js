const SLIDES = [
  "slide-01.html",
  "slide-02.html",
  "slide-03.html",
  "slide-04.html",
  "slide-05.html",
  "slide-06.html",
  "slide-07.html",
  "slide-08.html",
  "slide-09.html",
  "slide-10.html",
  "slide-11.html",
];

const SPOTS = [
  { mode: "roam", center: { x: 72, y: 42 }, rx: 16, ry: 21, speed: 0.38 },
  { mode: "rest", x: 84, y: 18.2, onBorder: true },
  { mode: "rest", x: 84, y: 18.2, onBorder: true },
  { mode: "rest", x: 84, y: 18.2, onBorder: true },
  { mode: "rest", x: 84, y: 18.2, onBorder: true },
  { mode: "rest", x: 84, y: 18.2, onBorder: true },
  { mode: "rest", x: 84, y: 18.2, onBorder: true },
  { mode: "rest", x: 14, y: 70, onBorder: true },
  { mode: "rest", x: 78, y: 18.2, onBorder: true, flip: true },
  { mode: "roam", center: { x: 79, y: 69 }, rx: 11, ry: 10, speed: 0.55 },
  { mode: "roam", center: { x: 79, y: 69 }, rx: 11, ry: 10, speed: 0.55 },
];

let current = 0;
let firstRender = true;
let rafId = null;
let lastTime = 0;
let flipStart = 0;
let flipDir = 1;
let nextFlipAt = 0;

const frame = document.getElementById("slide-frame");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progress-bar");
const plane = document.getElementById("plane");
const stage = document.querySelector(".stage");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const fullscreenBtn = document.getElementById("fullscreen");

const planeState = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  angle: 0,
  spin: 0,
};

function pad(n) {
  return String(n).padStart(2, "0");
}

function spotTarget(now) {
  const spot = SPOTS[current];
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const planeWidth = plane.clientWidth || 80;

  if (spot.mode === "roam") {
    const t = (now / 1000) * spot.speed;
    const cx = (spot.center.x / 100) * width;
    const cy = (spot.center.y / 100) * height;
    const rx = (spot.rx / 100) * width;
    const ry = (spot.ry / 100) * height;
    return {
      x: cx + Math.cos(t) * rx,
      y: cy + Math.sin(t) * ry,
      vx: -Math.sin(t) * rx * spot.speed,
      vy: Math.cos(t) * ry * spot.speed,
    };
  }

  const x = (spot.x / 100) * width;
  let y = (spot.y / 100) * height;
  if (spot.onBorder) {
    y -= planeWidth * 0.34;
  }
  return { x: x, y: y, vx: 0, vy: 0 };
}

function paintPlane(speed) {
  const stretch = 1 + Math.min(speed / 1800, 0.12);
  plane.style.transform =
    "translate(" +
    planeState.x +
    "px, " +
    planeState.y +
    "px) translate(-50%, -50%) rotate(" +
    (planeState.angle + planeState.spin) +
    "deg) scale(" +
    stretch +
    ")";
}

function snapPlane() {
  const target = spotTarget(performance.now());
  planeState.x = target.x;
  planeState.y = target.y;
  planeState.vx = 0;
  planeState.vy = 0;
  planeState.angle = 0;
  paintPlane(0);
}

function tick(now) {
  if (!lastTime) {
    lastTime = now;
  }
  const dt = Math.min((now - lastTime) / 1000, 0.033);
  lastTime = now;

  const spot = SPOTS[current];
  const roam = spot.mode === "roam";
  const target = spotTarget(now);
  const dx = target.x - planeState.x;
  const dy = target.y - planeState.y;
  const dist = Math.hypot(dx, dy);
  const shortSide = Math.min(stage.clientWidth, stage.clientHeight);

  let maxSpeed;
  let desiredVx;
  let desiredVy;

  if (roam) {
    maxSpeed = Math.max(300, shortSide * 0.9);
    desiredVx = target.vx + dx * 1.4;
    desiredVy = target.vy + dy * 1.4;
  } else {
    maxSpeed = Math.max(700, shortSide * 1.9);
    const arriveRadius = Math.max(120, shortSide * 0.2);
    let desiredSpeed = maxSpeed;
    if (dist < arriveRadius) {
      desiredSpeed = maxSpeed * (dist / arriveRadius);
    }
    desiredVx = dist > 0 ? (dx / dist) * desiredSpeed : 0;
    desiredVy = dist > 0 ? (dy / dist) * desiredSpeed : 0;
  }

  const desiredMag = Math.hypot(desiredVx, desiredVy);
  if (desiredMag > maxSpeed) {
    desiredVx *= maxSpeed / desiredMag;
    desiredVy *= maxSpeed / desiredMag;
  }

  const steer = roam ? 2.6 : 4.4;
  const drag = roam ? 2.4 : 2.1;
  planeState.vx += (desiredVx - planeState.vx) * steer * dt;
  planeState.vy += (desiredVy - planeState.vy) * steer * dt;

  const decay = Math.exp(-drag * dt);
  planeState.vx *= decay;
  planeState.vy *= decay;
  planeState.x += planeState.vx * dt;
  planeState.y += planeState.vy * dt;

  const speed = Math.hypot(planeState.vx, planeState.vy);

  let targetAngle = 0;
  if (speed > 25) {
    targetAngle = (Math.atan2(planeState.vy, planeState.vx) * 180) / Math.PI + 45;
  }
  if (!roam && dist < Math.max(120, shortSide * 0.2) * 0.5 && speed < 140) {
    targetAngle = 0;
  }
  targetAngle += Math.sin(now / 85) * 2.4 * Math.min(1, speed / maxSpeed);

  let angleDiff = ((targetAngle - planeState.angle + 540) % 360) - 180;
  planeState.angle += angleDiff * Math.min(1, 9 * dt);
  planeState.angle = ((planeState.angle + 540) % 360) - 180;

  const flipEnabled = spot.flip === true;
  if (flipEnabled) {
    if (!flipStart && now >= nextFlipAt) {
      flipStart = now;
      flipDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (flipStart) {
      const p = Math.min(1, (now - flipStart) / 700);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      planeState.spin = 360 * eased * flipDir;
      if (p >= 1) {
        planeState.spin = 0;
        flipStart = 0;
        nextFlipAt = now + 1200 + Math.random() * 1800;
      }
    }
  } else {
    planeState.spin = 0;
    flipStart = 0;
    nextFlipAt = 0;
  }

  paintPlane(speed);

  if (!roam && !flipEnabled && dist < 3 && speed < 30 && Math.abs(planeState.angle) < 1.5) {
    planeState.x = target.x;
    planeState.y = target.y;
    planeState.vx = 0;
    planeState.vy = 0;
    planeState.angle = 0;
    paintPlane(0);
    rafId = null;
    return;
  }

  rafId = requestAnimationFrame(tick);
}

function startFlight() {
  lastTime = 0;
  if (rafId === null) {
    rafId = requestAnimationFrame(tick);
  }
}

function render() {
  frame.src = SLIDES[current];
  counter.textContent = pad(current + 1) + " / " + pad(SLIDES.length);
  const percent = ((current + 1) / SLIDES.length) * 100;
  progressBar.style.width = percent + "%";

  if (SPOTS[current].flip === true) {
    nextFlipAt = performance.now() + 700;
    flipStart = 0;
    planeState.spin = 0;
  } else {
    flipStart = 0;
    planeState.spin = 0;
    nextFlipAt = 0;
  }

  if (firstRender) {
    snapPlane();
    firstRender = false;
    if (SPOTS[current].mode === "roam") {
      startFlight();
    }
  } else {
    startFlight();
  }

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === SLIDES.length - 1;
}

function goTo(index) {
  if (index < 0 || index >= SLIDES.length) {
    return;
  }
  current = index;
  render();
}

function next() {
  goTo(current + 1);
}

function prev() {
  goTo(current - 1);
}

function toggleFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    document.documentElement.requestFullscreen();
  }
}

window.addEventListener("resize", function () {
  if (rafId === null) {
    snapPlane();
  }
});

nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);
fullscreenBtn.addEventListener("click", toggleFullscreen);

document.addEventListener("fullscreenchange", function () {
  const label = document.fullscreenElement ? "Exit fullscreen" : "Fullscreen";
  fullscreenBtn.setAttribute("aria-label", label);
  fullscreenBtn.title = label;
});

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    next();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    prev();
  } else if (event.key === "Home") {
    event.preventDefault();
    goTo(0);
  } else if (event.key === "End") {
    event.preventDefault();
    goTo(SLIDES.length - 1);
  } else if (event.key === "f" || event.key === "F") {
    event.preventDefault();
    toggleFullscreen();
  }
});

render();
