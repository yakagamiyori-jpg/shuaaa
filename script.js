gsap.registerPlugin(ScrollTrigger);

/* =====================================================
   INTRO SEQUENCER
===================================================== */
const scenes = [
  document.getElementById("scene1"),
  document.getElementById("scene2"),
  document.getElementById("scene3"),
  document.getElementById("scene4"),
  document.getElementById("scene5")
];

const introBarFill = document.getElementById("introBarFill");
let current = 0;
const SCENE_TIME = 3000;

gsap.to(introBarFill, { width: "100%", duration: (SCENE_TIME * scenes.length) / 1000, ease: "none" });

function nextScene(){
  if(current < scenes.length - 1){
    scenes[current].classList.remove("active");
    current++;
    scenes[current].classList.add("active");
  }else{
    clearInterval(introInterval);
    document.getElementById("giftBtn").style.display = "inline-block";
    gsap.from("#giftBtn", { y: 20, opacity: 0, duration: .8 });
  }
}

const introInterval = setInterval(nextScene, SCENE_TIME);

/* =====================================================
   OPEN GIFT
===================================================== */
const giftBtn = document.getElementById("giftBtn");

giftBtn.addEventListener("click", () => {

  fireConfetti();

  gsap.to("#intro", {
    opacity: 0,
    duration: 1,
    onComplete: () => {
      document.getElementById("intro").style.display = "none";
      const exp = document.getElementById("experience");
      exp.style.display = "block";

      gsap.from("#heroImage", { scale: 1.4, duration: 3 });
      gsap.from(".heroGlow", { opacity: 0, duration: 2 });
      gsap.from("#hero h1", { y: 40, opacity: 0, duration: 1 });
      gsap.from("#hero h2", { y: 40, opacity: 0, duration: 1, delay: .4 });
      gsap.from("#hero p", { y: 40, opacity: 0, duration: 1, delay: .8 });
      gsap.from(".heroHeart", { scale: 0, opacity: 0, duration: .6, delay: 1.2 });

      startFloatingElements();
      initScrollReveals();
    }
  });
});

/* =====================================================
   CONFETTI HELPERS
===================================================== */
function fireConfetti(){
  if(typeof confetti !== "function") return;
  confetti({ particleCount: 120, spread: 90, origin: { y: .6 }, colors: ["#ff5fa2","#b98bff","#ffd88a","#ffffff"] });
  setTimeout(() => confetti({ particleCount: 60, spread: 120, origin: { y: .4 }, colors: ["#ff5fa2","#b98bff","#ffd88a"] }), 300);
}

function fireBigConfetti(){
  if(typeof confetti !== "function") return;
  const duration = 2500;
  const end = Date.now() + duration;
  (function frame(){
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0 }, colors: ["#ff5fa2","#b98bff","#ffd88a"] });
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1 }, colors: ["#ff5fa2","#b98bff","#ffd88a"] });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
}

/* =====================================================
   FLOATING ELEMENTS
===================================================== */
const floatEmojis = ["❤","✨","🌸","🦋","⭐"];
const floatLayer = document.getElementById("floatLayer");
let floatingActive = false;
let floatIntervalId = null;

function spawnFloatItem(){
  const el = document.createElement("span");
  el.className = "floatItem";
  el.textContent = floatEmojis[Math.floor(Math.random() * floatEmojis.length)];

  const left = Math.random() * 100;
  const duration = 10 + Math.random() * 8;
  const drift = (Math.random() * 160 - 80) + "px";
  const size = .9 + Math.random() * 1.1;

  el.style.left = left + "vw";
  el.style.fontSize = size + "rem";
  el.style.setProperty("--drift", drift);
  el.style.animationDuration = duration + "s";

  floatLayer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000 + 200);
}

function startFloatingElements(){
  if(floatingActive) return;
  floatingActive = true;
  floatIntervalId = setInterval(spawnFloatItem, 900);
}

/* =====================================================
   SCROLL REVEALS
===================================================== */
function initScrollReveals(){

  gsap.utils.toArray(".polaroid").forEach((card, i) => {
    gsap.to(card, {
      opacity: 1,
      duration: .8,
      delay: i * .08,
      scrollTrigger: { trigger: card, start: "top 85%" }
    });
  });

  gsap.utils.toArray(".timelineItem").forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: .9,
      ease: "power2.out",
      scrollTrigger: { trigger: item, start: "top 80%" }
    });
  });

  gsap.to(".madeWith", {
    opacity: 1,
    duration: 1.2,
    scrollTrigger: { trigger: "#ending", start: "top 40%" }
  });

  gsap.to(".finalLine", {
    opacity: 1,
    duration: 1.2,
    delay: .6,
    scrollTrigger: { trigger: "#ending", start: "top 30%" }
  });

  let endingFired = false;
  ScrollTrigger.create({
    trigger: "#ending",
    start: "top 20%",
    onEnter: () => {
      if(endingFired) return;
      endingFired = true;
      fireConfetti();
    }
  });
}

/* =====================================================
   GALLERY LIGHTBOX
===================================================== */
const polaroids = Array.from(document.querySelectorAll(".polaroid"));
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
let lightboxIndex = 0;

function openLightbox(index){
  lightboxIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
}

function updateLightbox(){
  const photo = polaroids[lightboxIndex].querySelector(".polaroidPhoto");
  const bg = getComputedStyle(photo).backgroundImage;
  lightboxImage.style.backgroundImage = bg;
}

polaroids.forEach((p, i) => {
  p.addEventListener("click", () => openLightbox(i));
});

document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => { if(e.target === lightbox) lightbox.classList.remove("open"); });

document.getElementById("lightboxPrev").addEventListener("click", () => {
  lightboxIndex = (lightboxIndex - 1 + polaroids.length) % polaroids.length;
  updateLightbox();
});
document.getElementById("lightboxNext").addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % polaroids.length;
  updateLightbox();
});

/* swipe support */
let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; });
lightbox.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if(dx > 50) document.getElementById("lightboxPrev").click();
  if(dx < -50) document.getElementById("lightboxNext").click();
});

/* =====================================================
   LETTER / ENVELOPE
===================================================== */
const letterMessage =
  "Dear Shuaa,\n\nOn a day that's all about you, I just wanted to say how grateful I am to know you. " +
  "Your kindness, your laugh, the way you light up a room, all of it matters more than you probably know. " +
  "I hope this year brings you every bit of joy you deserve.\n\nHappy Birthday.";

const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");
const envelopeHint = document.getElementById("envelopeHint");
let letterOpened = false;
let typing = false;

envelope.addEventListener("click", () => {
  if(letterOpened) return;
  letterOpened = true;
  envelope.classList.add("open");
  envelopeHint.style.opacity = "0";

  setTimeout(() => typeLetter(letterMessage), 700);
});

function typeLetter(text){
  if(typing) return;
  typing = true;
  let i = 0;
  letterText.textContent = "";
  const speed = 28;

  function type(){
    if(i < text.length){
      letterText.textContent += text.charAt(i) === "\n" ? " " : text.charAt(i);
      if(text.charAt(i) === "\n") letterText.innerHTML += "<br><br>";
      i++;
      setTimeout(type, speed);
    }else{
      typing = false;
    }
  }
  type();
}

/* =====================================================
   EASTER EGG (5 clicks on ending heart)
===================================================== */
const easterHeart = document.getElementById("easterHeart");
const easterModal = document.getElementById("easterModal");
let heartClicks = 0;

easterHeart.addEventListener("click", () => {
  heartClicks++;
  gsap.fromTo(easterHeart, { scale: 1.4 }, { scale: 1, duration: .3 });

  if(heartClicks >= 5){
    heartClicks = 0;
    easterModal.classList.add("open");
    fireBigConfetti();
  }
});

document.getElementById("easterClose").addEventListener("click", () => {
  easterModal.classList.remove("open");
});
easterModal.addEventListener("click", (e) => { if(e.target === easterModal) easterModal.classList.remove("open"); });

/* =====================================================
   MUSIC PLAYER
===================================================== */
const bgMusic = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const albumCover = document.getElementById("albumCover");
const progressBar = document.getElementById("progressBar");
const musicPlayer = document.getElementById("musicPlayer");

let isPlaying = false;

playBtn.addEventListener("click", () => {
  if(isPlaying){
    bgMusic.pause();
    albumCover.classList.remove("spin");
    musicPlayer.classList.remove("playing");
    playBtn.innerHTML = "▶";
  }else{
    bgMusic.play().catch(() => {});
    albumCover.classList.add("spin");
    musicPlayer.classList.add("playing");
    playBtn.innerHTML = "❚❚";
  }
  isPlaying = !isPlaying;
});

bgMusic.addEventListener("timeupdate", () => {
  const progress = (bgMusic.currentTime / bgMusic.duration) * 100 || 0;
  progressBar.style.width = progress + "%";
});
