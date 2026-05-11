/* ================================================================
   ✏️  CUSTOMIZE YOUR WEBSITE HERE
   ================================================================ */
const CONFIG = {
    // ── Your details
    yourName: "AJ Dionisio",
    herName: "My Baby",

    // ── Hero background (URL or local file path)
    heroImage: "cinnamoroll_bg.png",

    // ── Password (numbers only, 4 digits)
    password: "0114",
    lockTitle: "For Your Eyes Only",
    lockHint: "Enter our special code 💕",

    // ── Letter
    letterDate: "MAY 14, 2026",
    letterGreeting: "Dear My Baby,",
    letterBody:
        `Happy 16th Monthsary, baby. 🤍

Sixteen months with you, and honestly, my love for you only keeps growing stronger every single day. There are so many things I want to say, but words will never truly be enough to explain how much you mean to me.

Thank you for staying by my side through everything. through the happy moments, the difficult days, and even the times when I wasn’t easy to understand or love. Thank you for your patience, your understanding, and for never giving up on us.

I’m sorry for the times I hurt you, for my shortcomings, and for the moments I made you question your worth, because the truth is, you are one of the best things that ever happened to me. You deserve a love that feels safe, genuine, and constant, and I promise to keep learning and growing to become better for you and for us.

Baby, I’m so proud of you and the person you continue to become. Thank you for being my peace, my comfort, and my home in this chaotic world.

No matter what happens, I’ll continue choosing you, loving you, and growing with you. Thank you for these beautiful 16 months, baby. I wouldn’t trade them for anything.

I love you so much, Kate. Happy 16th monthsary, baby. 💖 you for staying with me through everything. I'm sorry for the times I have not and different. You deserve the best, and I'm trying to be better every day. I'm so proud of you, baby. I love you always.`,
    letterSignature: "Yours forever,",

    // ── Photo Collage section
    collageLabel: "for us, always",
    collageTitle: "Photo Collage",
    collageSubtitle: "Today you reminded me how much I love you, how blessed I am to call you mine.",

    // ── Pre-loaded polaroid photos (add local paths or URLs)
    photos: [
        { src: "photos/photo1.jpg", caption: "us 🌸" },
        { src: "photos/photo2.jpg", caption: "always 💕" },
        { src: "photos/photo3.jpg", caption: "forever ✨" },
        { src: "photos/photo4.jpg", caption: "together 💙" },
        { src: "photos/photo5.jpg", caption: "love ☁️" },
        { src: "photos/photo6.jpg", caption: "proud of us 🎓" },
    ],

    // ── Reasons I love you
    reasonsTitle: "Why I Love You",
    reasons: [
        { icon: "✨", text: "Your beautiful smile that lights up my darkest days." },
        { icon: "😂", text: "How we laugh together about everything." },
        { icon: "🫂", text: "The way you hold me and make everything feel okay." },
        { icon: "🧠", text: "Your strength and how much you inspire me." },
        { icon: "💖", text: "Your kind, caring heart." },
        { icon: "🔮", text: "Because you are simply my soulmate." },
    ],
};
/* ================================================================
   🚫 NO NEED TO EDIT BELOW THIS LINE
   ================================================================ */

let currentPin = [];
const MAX_PIN = 4;

/* ── Helper: navigate between pages ── */
function goTo(targetId) {
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
        if (!p.classList.contains('page-landing-root') && p.id !== 'page-landing') {
            p.classList.add('hidden-page');
        }
    });
    const target = document.getElementById(targetId);
    target.classList.remove('hidden-page');
    target.classList.add('active');
}

/* ── Set background images ── */
function setBg(id, src) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!src) { el.style.background = 'linear-gradient(135deg,#ff7043,#ff4081,#7b1fa2)'; return; }
    // Use the source as-is for relative paths (compatible with GitHub Pages)
    const clean = src; 
    el.style.backgroundImage = `url('${clean}')`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
}

/* ── Floating hearts ── */
function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = ['☁️', '⭐', '✨', '🌟', '❄️', '💙', '🐾', '💫'][Math.floor(Math.random() * 8)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (Math.random() * 1.2 + 0.7) + 'rem';
    h.style.animationDuration = (Math.random() * 4 + 5) + 's';
    document.getElementById('heart-container').appendChild(h);
    setTimeout(() => h.remove(), 9000);
}
setInterval(spawnHeart, 500);

/* ── PIN logic ── */
function updatePinDisplay(error = false) {
    for (let i = 0; i < MAX_PIN; i++) {
        const box = document.getElementById('pin-' + i);
        box.querySelector('span').textContent = currentPin[i] ? '●' : '';
        box.classList.toggle('filled', !!currentPin[i]);
        box.classList.toggle('error', error);
    }
}
function checkPin() {
    if (currentPin.join('') === CONFIG.password) {
        updatePinDisplay(false);
        setTimeout(() => goTo('page-letter'), 350);
    } else {
        updatePinDisplay(true);
        document.getElementById('lock-subtitle').textContent = "Wrong password. Try again! 💔";
        setTimeout(() => {
            currentPin = [];
            updatePinDisplay(false);
            document.getElementById('lock-subtitle').textContent = CONFIG.lockHint;
        }, 900);
    }
}

/* ── Polaroid builder ── */
function makePolaroid(src, caption, rot) {
    const div = document.createElement('div');
    div.className = 'polaroid';
    div.style.setProperty('--rot', rot + 'deg');
    if (src) {
        const img = document.createElement('img');
        img.src = src; // Simply use the relative path
        img.alt = caption;
        div.appendChild(img);
    } else {
        const ph = document.createElement('div');
        ph.style.cssText = `width:100%;aspect-ratio:1/1;background:linear-gradient(135deg,#ffd6e7,#ffb3d1);border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:2rem;`;
        ph.textContent = '🖼️';
        div.appendChild(ph);
    }
    const cap = document.createElement('div');
    cap.className = 'polaroid-caption';
    cap.textContent = caption;
    div.appendChild(cap);

    // Make clickable
    div.addEventListener('click', () => {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');

        lightbox.classList.add('active-lightbox');
        lightboxImg.src = src; // Simply use the relative path
        lightboxCaption.innerHTML = caption;
    });

    return div;
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {

    // Lightbox close logic
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    if (closeBtn) {
        closeBtn.onclick = function () {
            lightbox.classList.remove('active-lightbox');
        }
    }
    lightbox.onclick = function (event) {
        if (event.target == lightbox || event.target.classList.contains('landing-overlay')) {
            lightbox.classList.remove('active-lightbox');
        }
    }

    // Music Logic
    const music = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-control');
    const volumeSlider = document.getElementById('volume-slider');
    let isMuted = false;

    // Set initial volume
    if (music && volumeSlider) {
        music.volume = volumeSlider.value;
    }

    function playMusic() {
        if (music && music.paused) {
            music.play().catch(e => console.log("Autoplay blocked or audio error:", e));
        }
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            music.muted = isMuted;
            musicBtn.classList.toggle('muted', isMuted);
        });
    }

    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            music.volume = e.target.value;
            if (music.volume > 0) {
                isMuted = false;
                music.muted = false;
                musicBtn.classList.remove('muted');
            }
        });
    }

    // Set backgrounds
    setBg('landing-bg', CONFIG.heroImage);
    setBg('lock-bg', CONFIG.heroImage);
    setBg('letter-bg', CONFIG.heroImage);
    setBg('collage-bg', CONFIG.heroImage);
    setBg('lightbox-bg', CONFIG.heroImage);

    // Lock page
    document.getElementById('lock-title').textContent = CONFIG.lockTitle;
    document.getElementById('lock-subtitle').textContent = CONFIG.lockHint;

    // Letter
    document.getElementById('letter-stamp').textContent = CONFIG.letterDate;
    document.getElementById('letter-greeting').textContent = CONFIG.letterGreeting;
    document.getElementById('letter-body').textContent = CONFIG.letterBody;
    document.getElementById('letter-sig').textContent = CONFIG.letterSignature + ' ' + CONFIG.yourName;

    // Collage labels
    document.getElementById('collage-label').textContent = CONFIG.collageLabel;
    document.getElementById('collage-title').textContent = CONFIG.collageTitle;
    document.getElementById('collage-subtitle').textContent = CONFIG.collageSubtitle;

    // Preloaded photos
    const grid = document.getElementById('polaroid-grid');
    const rots = [-3, 2, -2, 3, -1, 2];
    CONFIG.photos.forEach((p, i) => {
        grid.appendChild(makePolaroid(p.src, p.caption, rots[i % rots.length]));
    });



    // ── Page 1: Envelope click → Lock
    document.getElementById('open-envelope-btn').addEventListener('click', () => {
        playMusic(); // Start music on interaction
        goTo('page-lock');
    });

    // ── Page 2: Keypad
    document.querySelectorAll('.key-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const k = btn.dataset.key;
            if (k === 'clear') { currentPin = []; updatePinDisplay(); return; }
            if (k === 'del') { currentPin.pop(); updatePinDisplay(); return; }
            if (currentPin.length < MAX_PIN) {
                currentPin.push(k);
                updatePinDisplay();
                if (currentPin.length === MAX_PIN) setTimeout(checkPin, 200);
            }
        });
    });

    // ── Page 3: Letter next → Collage
    document.getElementById('letter-next-btn').addEventListener('click', () => {
        goTo('page-collage');
    });


    // ── Page 4: Collage back → Letter
    document.getElementById('btn-letter-back').addEventListener('click', () => {
        goTo('page-letter');
    });



    // Set landing as active
    document.getElementById('page-landing').classList.add('active');
    updatePinDisplay();
});
