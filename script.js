document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Floating Balloons Background Setup
    // ----------------------------------------------------
    const balloonContainer = document.getElementById('balloonContainer');
    const balloonColors = ['#ff2a75', '#9d4edd', '#ffd700', '#00f2fe', '#ff758c', '#4cc9f0'];

    function createBalloons() {
        if (!balloonContainer) return;
        for (let i = 0; i < 16; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
            const left = Math.random() * 100;
            const delay = Math.random() * 12;
            const duration = 10 + Math.random() * 8;

            balloon.style.backgroundColor = color;
            balloon.style.left = `${left}%`;
            balloon.style.animationDelay = `${delay}s`;
            balloon.style.animationDuration = `${duration}s`;
            balloonContainer.appendChild(balloon);
        }
    }
    createBalloons();

    // ----------------------------------------------------
    // 2. Fireworks & Confetti Canvas Engine
    // ----------------------------------------------------
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let particles = [];

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.radius = Math.random() * 4 + 2;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.008;
            this.gravity = 0.1;
        }

        update() {
            this.vx *= 0.98;
            this.vy *= 0.98;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.decay;
        }

        draw() {
            if (!ctx) return;
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.alpha);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
    }

    function createFireworkBurst(x, y, count = 70) {
        const colors = ['#ff2a75', '#ffd700', '#00f2fe', '#9d4edd', '#ffffff', '#ff758c'];
        for (let i = 0; i < count; i++) {
            const color = colors[Math.floor(Math.random() * colors.length)];
            particles.push(new Particle(x, y, color));
        }
    }

    function animateParticles() {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles = particles.filter(p => p.alpha > 0);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    function triggerMassiveConfetti() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        createFireworkBurst(w * 0.3, h * 0.4, 90);
        createFireworkBurst(w * 0.7, h * 0.4, 90);
        setTimeout(() => createFireworkBurst(w * 0.5, h * 0.3, 120), 200);
        setTimeout(() => createFireworkBurst(w * 0.2, h * 0.5, 80), 400);
        setTimeout(() => createFireworkBurst(w * 0.8, h * 0.5, 80), 600);
    }

    // ----------------------------------------------------
    // 3. Web Audio API Happy Birthday Synth Player
    // ----------------------------------------------------
    let audioCtx = null;
    let isPlayingMusic = false;
    let musicTimer = null;

    const notes = [
        { note: 261.63, duration: 0.35 }, // C4
        { note: 261.63, duration: 0.25 }, // C4
        { note: 293.66, duration: 0.6 },  // D4
        { note: 261.63, duration: 0.6 },  // C4
        { note: 349.23, duration: 0.6 },  // F4
        { note: 329.63, duration: 1.0 },  // E4

        { note: 261.63, duration: 0.35 }, // C4
        { note: 261.63, duration: 0.25 }, // C4
        { note: 293.66, duration: 0.6 },  // D4
        { note: 261.63, duration: 0.6 },  // C4
        { note: 392.00, duration: 0.6 },  // G4
        { note: 349.23, duration: 1.0 },  // F4

        { note: 261.63, duration: 0.35 }, // C4
        { note: 261.63, duration: 0.25 }, // C4
        { note: 523.25, duration: 0.6 },  // C5
        { note: 440.00, duration: 0.6 },  // A4
        { note: 349.23, duration: 0.6 },  // F4
        { note: 329.63, duration: 0.6 },  // E4
        { note: 293.66, duration: 0.8 },  // D4

        { note: 466.16, duration: 0.35 }, // Bb4
        { note: 466.16, duration: 0.25 }, // Bb4
        { note: 440.00, duration: 0.6 },  // A4
        { note: 349.23, duration: 0.6 },  // F4
        { note: 392.00, duration: 0.6 },  // G4
        { note: 349.23, duration: 1.2 }   // F4
    ];

    function playNote(freq, duration) {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.value = freq;

        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    function playHappyBirthdaySong() {
        if (isPlayingMusic) return;
        isPlayingMusic = true;
        document.getElementById('musicStatusText').textContent = 'Pause Song ⏸️';

        let index = 0;
        function nextNote() {
            if (!isPlayingMusic) return;
            if (index >= notes.length) {
                index = 0; // loop
            }
            const item = notes[index];
            playNote(item.note, item.duration);
            index++;
            musicTimer = setTimeout(nextNote, item.duration * 750);
        }
        nextNote();
    }

    function stopMusic() {
        isPlayingMusic = false;
        if (musicTimer) clearTimeout(musicTimer);
        document.getElementById('musicStatusText').textContent = 'Play Song 🎵';
    }

    const musicToggleBtn = document.getElementById('musicToggleBtn');
    if (musicToggleBtn) {
        musicToggleBtn.addEventListener('click', () => {
            if (isPlayingMusic) {
                stopMusic();
            } else {
                playHappyBirthdaySong();
            }
        });
    }

    // ----------------------------------------------------
    // 4. Interactive Birthday Cake & Blow Candles
    // ----------------------------------------------------
    const candles = document.querySelectorAll('.candle');
    const blowCandlesBtn = document.getElementById('blowCandlesBtn');
    const relightCandlesBtn = document.getElementById('relightCandlesBtn');
    const wishGrantedBanner = document.getElementById('wishGrantedBanner');

    function checkAllCandlesBlown() {
        const allBlown = Array.from(candles).every(c => c.classList.contains('blown-out'));
        if (allBlown) {
            triggerMassiveConfetti();
            if (wishGrantedBanner) wishGrantedBanner.classList.remove('hidden');
            if (!isPlayingMusic) playHappyBirthdaySong();
        }
    }

    candles.forEach(candle => {
        candle.addEventListener('click', (e) => {
            if (!candle.classList.contains('blown-out')) {
                candle.classList.add('blown-out');
                const rect = candle.getBoundingClientRect();
                createFireworkBurst(rect.left + rect.width / 2, rect.top, 30);
                checkAllCandlesBlown();
            }
        });
    });

    if (blowCandlesBtn) {
        blowCandlesBtn.addEventListener('click', () => {
            candles.forEach((c, idx) => {
                setTimeout(() => {
                    c.classList.add('blown-out');
                    if (idx === candles.length - 1) {
                        checkAllCandlesBlown();
                    }
                }, idx * 120);
            });
        });
    }

    if (relightCandlesBtn) {
        relightCandlesBtn.addEventListener('click', () => {
            candles.forEach(c => c.classList.remove('blown-out'));
            if (wishGrantedBanner) wishGrantedBanner.classList.add('hidden');
        });
    }

    // ----------------------------------------------------
    // 5. Interactive Birthday Card Envelope
    // ----------------------------------------------------
    const envelope = document.querySelector('.envelope');
    if (envelope) {
        envelope.addEventListener('click', () => {
            envelope.classList.toggle('open');
        });
    }

    // ----------------------------------------------------
    // 6. Real-Time Wishes Board API Integration
    // ----------------------------------------------------
    const wishesGrid = document.getElementById('wishesGrid');
    const addWishForm = document.getElementById('addWishForm');
    const emojiOpts = document.querySelectorAll('.emoji-opt');
    let selectedEmoji = '🎁';

    emojiOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            emojiOpts.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            selectedEmoji = opt.getAttribute('data-emoji') || '🎁';
        });
    });

    function renderWishCard(wish) {
        const card = document.createElement('div');
        card.className = 'wish-card';
        const formattedDate = wish.created_at ? new Date(wish.created_at).toLocaleDateString() : 'Just now';
        
        card.innerHTML = `
            <div class="wish-header">
                <div class="wish-avatar">${wish.avatar_emoji || '🎉'}</div>
                <div>
                    <div class="wish-author">${escapeHtml(wish.name)}</div>
                    <div class="wish-date">${formattedDate}</div>
                </div>
            </div>
            <p class="wish-body">${escapeHtml(wish.message)}</p>
        `;
        return card;
    }

    function escapeHtml(str) {
        return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    async function loadWishes() {
        if (!wishesGrid) return;
        try {
            const res = await fetch('/api/wishes');
            if (res.ok) {
                const data = await res.json();
                wishesGrid.innerHTML = '';
                data.forEach(wish => {
                    wishesGrid.appendChild(renderWishCard(wish));
                });
            }
        } catch (err) {
            console.error("Error fetching wishes:", err);
        }
    }
    loadWishes();

    if (addWishForm) {
        addWishForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('wishAuthorName');
            const msgInput = document.getElementById('wishMessageText');
            const submitBtn = document.getElementById('submitWishBtn');

            const name = nameInput.value.trim();
            const message = msgInput.value.trim();
            if (!name || !message) return;

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... ⏳';

            try {
                const res = await fetch('/api/wishes', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, message, emoji: selectedEmoji })
                });

                if (res.ok) {
                    const result = await res.json();
                    if (result.wish) {
                        wishesGrid.prepend(renderWishCard(result.wish));
                        createFireworkBurst(window.innerWidth / 2, window.innerHeight * 0.7, 50);
                        showToast("Your birthday wish has been added! 💖");
                        addWishForm.reset();
                        selectedEmoji = '🎁';
                        emojiOpts.forEach(o => o.classList.remove('active'));
                        if (emojiOpts[0]) emojiOpts[0].classList.add('active');
                    }
                }
            } catch (err) {
                console.error("Error adding wish:", err);
                showToast("Oops, failed to send wish. Try again!");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Birthday Wish</span> <i class="fas fa-paper-plane"></i>';
            }
        });
    }

    // ----------------------------------------------------
    // 7. Custom Sharable Link Generator Modal
    // ----------------------------------------------------
    const openShareModalBtn = document.getElementById('openShareModalBtn');
    const closeShareModalBtn = document.getElementById('closeShareModalBtn');
    const shareModal = document.getElementById('shareModal');
    const generateLinkBtn = document.getElementById('generateLinkBtn');
    const shareOutputBox = document.getElementById('shareOutputBox');
    const shareGeneratedUrl = document.getElementById('shareGeneratedUrl');
    const copyShareUrlBtn = document.getElementById('copyShareUrlBtn');

    if (openShareModalBtn && shareModal) {
        openShareModalBtn.addEventListener('click', () => shareModal.classList.remove('hidden'));
    }
    if (closeShareModalBtn && shareModal) {
        closeShareModalBtn.addEventListener('click', () => shareModal.classList.add('hidden'));
    }

    if (generateLinkBtn) {
        generateLinkBtn.addEventListener('click', async () => {
            const name = document.getElementById('shareRecipientName').value.trim() || 'Bestie';
            const age = document.getElementById('shareRecipientAge').value.trim() || '25';
            const msg = document.getElementById('shareCustomMsg').value.trim() || 'Wishing you a magnificent birthday!';

            try {
                const res = await fetch('/api/share_link', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, age, msg })
                });

                if (res.ok) {
                    const data = await res.json();
                    shareGeneratedUrl.value = data.share_url;
                    shareOutputBox.classList.remove('hidden');
                }
            } catch (err) {
                console.error("Error generating link:", err);
            }
        });
    }

    if (copyShareUrlBtn && shareGeneratedUrl) {
        copyShareUrlBtn.addEventListener('click', () => {
            shareGeneratedUrl.select();
            navigator.clipboard.writeText(shareGeneratedUrl.value);
            showToast("Copied custom birthday link to clipboard! 📋");
        });
    }

    // ----------------------------------------------------
    // 8. Toast Helper
    // ----------------------------------------------------
    function showToast(message) {
        const toast = document.getElementById('toastNotification');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3500);
    }
});
