// script.js - full file
// Keeps pages centered with translate(-50%,-50%) and uses translateX for sliding
// Also creates floating hearts and handles some page-specific animations/interactions

let currentPageIndex = 0;
let pages = null;
let questionAttempts = 0;

// -------------------- Heart background --------------------
function createHeart() {
  const container = document.querySelector('.heart-background');
  if (!container) return;

  const heart = document.createElement('div');
  heart.classList.add('floating-heart');

  // randomize size, position and timing
  const size = Math.random() * 20 + 12; // 12px - 32px
  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${Math.random() * 12 + 8}s`;
  heart.style.animationDelay = `${Math.random() * 5}s`;

  // subtle color variety
  const g = Math.floor(Math.random() * 70) + 150;
  const b = Math.floor(Math.random() * 70) + 170;
  heart.style.backgroundColor = `rgba(255, ${g}, ${b}, 0.6)`;

  container.appendChild(heart);

  // remove when animation ends to avoid too many DOM nodes
  heart.addEventListener('animationend', () => {
    heart.remove();
  });
}

function generateHearts(count = 20) {
  for (let i = 0; i < count; i++) {
    // stagger creation a bit for nicer effect
    setTimeout(createHeart, i * 120);
  }
  // keep generating new hearts over time
  setInterval(() => createHeart(), 1500);
}

// -------------------- Page show / hide logic --------------------
function showPage(index) {
  if (!pages) return;
  pages.forEach((page, i) => {
    if (i === index) {
      page.classList.add('active');
      // Keep centered and bring into view
      page.style.transform = 'translate(-50%, -50%) translateX(0)';
      page.style.opacity = '1';
      page.style.pointerEvents = 'auto';
    } else {
      page.classList.remove('active');
      // Move others off-screen to right by default
      page.style.transform = 'translate(-50%, -50%) translateX(100%)';
      page.style.opacity = '0';
      page.style.pointerEvents = 'none';
    }
  });

  currentPageIndex = index;

  // page-specific triggers (example: cake animation on page 3)
  if (currentPageIndex === 3) {
    setTimeout(animateCake, 500);
  }
}

function nextPage() {
  if (!pages) return;
  if (currentPageIndex < pages.length - 1) {
    const outgoing = pages[currentPageIndex];
    const incomingIndex = currentPageIndex + 1;
    const incoming = pages[incomingIndex];

    // Slide outgoing to left while keeping centering translate
    outgoing.style.transform = 'translate(-50%, -50%) translateX(-100%)';
    outgoing.style.opacity = '0';
    outgoing.style.pointerEvents = 'none';

    // after transition duration (match CSS transition), show incoming
    const TRANSITION_DELAY = 500; // ms - should match your CSS transition duration
    setTimeout(() => {
      // ensure outgoing is fully offscreen to the right for later reuse
      outgoing.style.transform = 'translate(-50%, -50%) translateX(100%)';

      // make incoming centered & visible
      incoming.style.transform = 'translate(-50%, -50%) translateX(0)';
      incoming.style.opacity = '1';
      incoming.style.pointerEvents = 'auto';
      incoming.classList.add('active');

      currentPageIndex = incomingIndex;

      // trigger page-specific actions if any
      if (currentPageIndex === 3) {
        setTimeout(animateCake, 300);
      }
    }, TRANSITION_DELAY);
  } else {
    // last page reached
    try {
      // If you want something fancier here, replace alert with custom modal
      alert('Hope you liked it ❤️');
    } catch (e) {
      console.log('Finished flow');
    }
  }
}

// Optional: navigate to a specific page index
function goToPage(index) {
  if (!pages) return;
  index = Math.max(0, Math.min(index, pages.length - 1));
  // immediate reset others, then show
  pages.forEach((p, i) => {
    p.style.transform = 'translate(-50%, -50%) translateX(100%)';
    p.style.opacity = '0';
    p.style.pointerEvents = 'none';
    p.classList.remove('active');
  });
  pages[index].style.transform = 'translate(-50%, -50%) translateX(0)';
  pages[index].style.opacity = '1';
  pages[index].style.pointerEvents = 'auto';
  pages[index].classList.add('active');
  currentPageIndex = index;
}

// -------------------- Question handling (example) --------------------
function handleQuestion(wantsToTell) {
  const questionResponse = document.getElementById('question-response');
  const questionNextButton = document.getElementById('question-next-button');

  if (wantsToTell) {
    if (questionResponse) {
      questionResponse.textContent = 'Theek hai… bata dena.';
      questionResponse.classList.remove('hidden');
      questionResponse.style.opacity = '1';
    }
    if (questionNextButton) questionNextButton.classList.remove('hidden');
    questionAttempts = 0;
  } else {
    questionAttempts++;
    if (questionAttempts === 1) {
      showPopup('Pakka nahi batana?');
    } else if (questionAttempts === 2) {
      showPopup('Sure? Ye last chance hai.');
    } else {
      if (questionResponse) {
        questionResponse.textContent = 'Theek hai… bata dena.';
        questionResponse.classList.remove('hidden');
      }
      if (questionNextButton) questionNextButton.classList.remove('hidden');
      questionAttempts = 0;
    }
  }
}

function showPopup(message = 'OK') {
  const popup = document.createElement('div');
  popup.classList.add('popup');
  popup.innerHTML = `<div class="popup-inner"><p>${message}</p><button class="popup-ok">OK</button></div>`;
  document.body.appendChild(popup);

  const okBtn = popup.querySelector('.popup-ok');
  okBtn.addEventListener('click', () => {
    popup.remove();
  });
}

// -------------------- Cake / gift animations (examples) --------------------
function animateCake() {
  const cakeEmoji = document.querySelector('.cake-emoji');
  const animationText = document.getElementById('cake-animation-text');

  if (!cakeEmoji || !animationText) return;

  cakeEmoji.style.transition = 'transform 400ms ease';
  cakeEmoji.style.transform = 'scale(1.15)';

  setTimeout(() => {
    animationText.textContent = 'Slice...';
    animationText.classList.remove('hidden');
    animationText.style.opacity = '1';
    animationText.style.transform = 'translate(-50%, -50%) scale(1)';
  }, 500);

  setTimeout(() => {
    animationText.textContent = 'Sweet Memories! 🎉';
  }, 1500);

  setTimeout(() => {
    animationText.style.opacity = '0';
    animationText.style.transform = 'translate(-50%, -50%) scale(0.8)';
    cakeEmoji.style.transform = 'scale(1)';
  }, 3000);
}

function openGift() {
  const giftBox = document.querySelector('.gift-box');
  const finalMessage = document.getElementById('final-message');
  const finalNextButton = document.getElementById('final-next-button');

  if (!giftBox) return;
  giftBox.style.transition = 'transform 300ms ease, opacity 300ms ease';
  giftBox.style.transform = 'scale(0)';
  giftBox.style.opacity = '0';

  setTimeout(() => {
    if (finalMessage) {
      finalMessage.classList.remove('hidden');
      finalMessage.style.opacity = '0';
      finalMessage.style.transform = 'translateY(20px)';
      setTimeout(() => {
        finalMessage.style.opacity = '1';
        finalMessage.style.transform = 'translateY(0)';
      }, 50);
    }
    if (finalNextButton) finalNextButton.classList.remove('hidden');
  }, 350);
}

// -------------------- Initialization --------------------
document.addEventListener('DOMContentLoaded', () => {
  // assign pages here (after DOM ready)
  pages = document.querySelectorAll('.page');

  // make sure each page is initially off-screen (right) and centered
  pages.forEach((p) => {
    p.style.position = 'absolute';
    p.style.left = '50%';
    p.style.top = '50%';
    p.style.transform = 'translate(-50%, -50%) translateX(100%)';
    p.style.opacity = '0';
    p.style.transition = 'transform 450ms ease, opacity 450ms ease';
    p.style.pointerEvents = 'none';
  });

  // show the first page
  showPage(0);

  // generate background hearts
  generateHearts(18);

  // If you have buttons with specific IDs in your HTML, hook them here if not done inline
  const nextBtns = document.querySelectorAll('[data-action="next"]');
  nextBtns.forEach((btn) => btn.addEventListener('click', nextPage));

  // optional: hook keyboard arrows
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextPage();
    if (e.key === 'ArrowLeft') {
      goToPage(Math.max(0, currentPageIndex - 1));
    }
  });
});