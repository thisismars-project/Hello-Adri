// ============================================
// DATA — edit questions/feedback here freely
// ============================================
const QUIZ = [
  {
    q: "Dimanakah kita main playground yang ada prosotan seremnya?",
    options: [
      { label: "Solo", correct: false, feedback: "Inget-inget dulu hayooo" },
      { label: "Jakarta", correct: false, feedback: "Hmm.. Salah nihhh" },
      { label: "Semarang", correct: true, feedback: "Yeay! Betul" }
    ]
  },
  {
    q: "Udah sampe part berapa Adri Effect yang ada di kamu, hayo!",
    options: [
      { label: "Satu", correct: false, feedback: "Inget-inget dulu hayooo" },
      { label: "Tiga", correct: true, feedback: "Ih tau aja kamo" },
      { label: "Empat", correct: false, feedback: "Kebanyakan bang, belum sampe empat hehe" }
    ]
  },
  {
    q: "Apa film pertama yang kita tonton together?",
    options: [
      { label: "Glass Onion", correct: false, feedback: "Tetooot! Salah" },
      { label: "Agak Laen", correct: true, feedback: "Hihi betooool" },
      { label: "James Bond", correct: false, feedback: "Hmm.. Salah nihhh" }
    ]
  }
];

// ============================================
// BUILD QUIZ
// ============================================
const quizList = document.getElementById('quizList');
const nextBtn = document.getElementById('nextBtn');
let answeredCount = 0;

QUIZ.forEach((item, qIndex) => {
  const wrap = document.createElement('div');
  wrap.className = 'quiz-item';

  const qEl = document.createElement('p');
  qEl.className = 'quiz-q';
  qEl.innerHTML = `<span class="quiz-num">${qIndex + 1}.</span>${item.q}`;
  wrap.appendChild(qEl);

  const optsEl = document.createElement('div');
  optsEl.className = 'quiz-opts';

  const feedbackEl = document.createElement('p');
  feedbackEl.className = 'quiz-feedback';

  item.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.type = 'button';
    btn.textContent = opt.label;
    btn.addEventListener('click', () => {
      // options stay clickable forever — user can change their answer anytime
      const siblings = optsEl.querySelectorAll('.quiz-opt');
      const alreadyAnswered = wrap.dataset.answered === '1';

      siblings.forEach((s) => { s.classList.remove('correct', 'wrong'); });

      if (opt.correct) {
        btn.classList.add('correct');
        feedbackEl.textContent = opt.feedback;
        feedbackEl.className = 'quiz-feedback correct';
        launchConfetti();
      } else {
        btn.classList.add('wrong');
        feedbackEl.textContent = opt.feedback;
        feedbackEl.className = 'quiz-feedback wrong';
      }

      if (!alreadyAnswered) {
        wrap.dataset.answered = '1';
        answeredCount++;
        if (answeredCount === QUIZ.length) {
          nextBtn.hidden = false;
          nextBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
    optsEl.appendChild(btn);
  });

  wrap.appendChild(optsEl);
  wrap.appendChild(feedbackEl);
  quizList.appendChild(wrap);
});

// ============================================
// PAGE / AUDIO CONTROL
// ============================================
const gate = document.getElementById('gate');
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const playBtn = document.getElementById('playBtn');
const muteBtn = document.getElementById('muteBtn');
const soundNudge = document.getElementById('soundNudge');
const bgm = document.getElementById('bgm');
bgm.volume = 0.6;

function tryPlayAudio() {
  const p = bgm.play();
  if (p !== undefined) {
    p.then(() => {
      soundNudge.hidden = true;
    }).catch(() => {
      // browser blocked it — show a visible retry chip instead of failing silently
      soundNudge.hidden = false;
    });
  }
}

function startExperience() {
  gate.hidden = true;
  page1.hidden = false;
  muteBtn.hidden = false;
  tryPlayAudio();
}

playBtn.addEventListener('click', startExperience);
playBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startExperience(); }
});

muteBtn.addEventListener('click', () => {
  if (bgm.paused) {
    tryPlayAudio();
    bgm.muted = false;
  } else {
    bgm.muted = !bgm.muted;
  }
  muteBtn.classList.toggle('is-muted', bgm.muted);
});

soundNudge.addEventListener('click', () => {
  bgm.muted = false;
  tryPlayAudio();
});

// Extra safety net: if the very first play() attempt got blocked,
// the next tap ANYWHERE on the page (e.g. answering a quiz option)
// will also try to start it — covers stricter mobile browser policies.
document.addEventListener('click', () => {
  if (!page1.hidden || !page2.hidden) {
    if (bgm.paused && !bgm.muted) tryPlayAudio();
  }
}, { capture: true });

nextBtn.addEventListener('click', () => {
  page1.hidden = true;
  page2.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// CONFETTI (lightweight, no dependencies)
// ============================================
function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confettiCanvas';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const colors = ['#1F7A76', '#E3B04B', '#FF8A65', '#4FB3A9', '#F3E7D1'];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.3,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: 2 + Math.random() * 3,
    speedX: -1.5 + Math.random() * 3,
    rotation: Math.random() * 360,
    rotationSpeed: -6 + Math.random() * 12
  }));

  let frame = 0;
  const maxFrames = 130;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frame++;
    if (frame < maxFrames) {
      requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  }
  draw();
}

window.addEventListener('resize', () => {
  const c = document.getElementById('confettiCanvas');
  if (c) { c.width = window.innerWidth; c.height = window.innerHeight; }
});
