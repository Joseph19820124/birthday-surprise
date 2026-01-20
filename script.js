/* ============================================
   BIRTHDAY SURPRISE WEBSITE - JAVASCRIPT
   Interactive Features & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true,
        offset: 100
    });

    // ============================================
    // NAVIGATION
    // ============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // FLOATING HEARTS IN HERO
    // ============================================
    const floatingHearts = document.getElementById('floatingHearts');
    const heartSymbols = ['♡', '♥', '❤', '💕', '💗'];

    function createFloatingHeart() {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 4 + 4) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        floatingHearts.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    // Create hearts periodically
    setInterval(createFloatingHeart, 800);

    // Initial hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingHeart, i * 300);
    }

    // ============================================
    // SURPRISE SECTION - GIFT BOX
    // ============================================
    const giftBox = document.getElementById('giftBox');
    const giftBoxWrapper = document.getElementById('giftBoxWrapper');
    const openGiftBtn = document.getElementById('openGiftBtn');
    const surpriseContent = document.getElementById('surpriseContent');
    const moreSurpriseBtn = document.getElementById('moreSurpriseBtn');

    function openGift() {
        // Add opening animation class
        giftBox.classList.add('opening');

        // Trigger confetti
        launchConfetti();

        // Show surprise content after animation
        setTimeout(() => {
            giftBoxWrapper.style.display = 'none';
            surpriseContent.classList.add('show');

            // Trigger heart rain
            createHeartRain();
        }, 800);
    }

    openGiftBtn.addEventListener('click', openGift);
    giftBox.addEventListener('click', openGift);

    // More surprise button
    moreSurpriseBtn.addEventListener('click', function() {
        launchConfetti();
        createHeartRain();
    });

    // ============================================
    // CONFETTI EFFECT
    // ============================================
    function launchConfetti() {
        const duration = 3000;
        const end = Date.now() + duration;

        // Colors matching the theme
        const colors = ['#FFB6C1', '#FF9EC1', '#E08F95', '#FFD700', '#F4C430', '#FFFFFF'];

        (function frame() {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();

        // Big burst in the center
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: colors
            });
        }, 500);
    }

    // ============================================
    // HEART RAIN EFFECT
    // ============================================
    function createHeartRain() {
        // Create container if it doesn't exist
        let heartRainContainer = document.querySelector('.heart-rain');
        if (!heartRainContainer) {
            heartRainContainer = document.createElement('div');
            heartRainContainer.className = 'heart-rain';
            document.body.appendChild(heartRainContainer);
        }

        // Clear existing hearts
        heartRainContainer.innerHTML = '';

        const heartColors = ['#FFB6C1', '#FF9EC1', '#E08F95', '#FFD700', '#D4A5A5'];
        const heartSymbols = ['♡', '♥', '❤', '💕', '💗', '💖', '💝'];

        // Create falling hearts
        for (let i = 0; i < 50; i++) {
            const heart = document.createElement('span');
            heart.className = 'falling-heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
            heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heartRainContainer.appendChild(heart);
        }

        // Remove container after animation
        setTimeout(() => {
            heartRainContainer.remove();
        }, 6000);
    }

    // ============================================
    // TYPEWRITER EFFECT (OPTIONAL)
    // ============================================
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        element.style.visibility = 'visible';

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Apply typewriter effect when timeline items come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const textElement = entry.target.querySelector('.timeline-text');
                if (textElement && textElement.dataset.text) {
                    typeWriter(textElement, textElement.dataset.text, 30);
                    observer.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.timeline-item').forEach(item => {
        const textElement = item.querySelector('.timeline-text');
        if (textElement && textElement.classList.contains('typewriter')) {
            textElement.dataset.text = textElement.textContent;
            observer.observe(item);
        }
    });

    // ============================================
    // BACKGROUND MUSIC
    // ============================================
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    let isPlaying = false;

    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicBtn.querySelector('.music-text').textContent = '背景音乐';
        } else {
            bgMusic.play().catch(e => {
                console.log('Audio play failed:', e);
                alert('请添加 music.mp3 文件到项目目录以启用背景音乐');
            });
            musicBtn.classList.add('playing');
            musicBtn.querySelector('.music-text').textContent = '暂停音乐';
        }
        isPlaying = !isPlaying;
    });

    // ============================================
    // PHOTO HOVER EFFECTS (ENHANCED)
    // ============================================
    document.querySelectorAll('.photo-item').forEach(photo => {
        photo.addEventListener('mouseenter', function() {
            this.style.zIndex = '20';
        });

        photo.addEventListener('mouseleave', function() {
            setTimeout(() => {
                this.style.zIndex = '10';
            }, 300);
        });
    });

    // ============================================
    // SCROLL PROGRESS (OPTIONAL ENHANCEMENT)
    // ============================================
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        document.documentElement.style.setProperty('--scroll-progress', scrollPercent + '%');
    }

    window.addEventListener('scroll', updateScrollProgress);

    // ============================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ============================================
    // EASTER EGG - KONAMI CODE
    // ============================================
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', function(e) {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Trigger mega celebration
                launchConfetti();
                launchConfetti();
                createHeartRain();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    // ============================================
    // SPECIAL DATE CHECK
    // ============================================
    function checkBirthday() {
        const today = new Date();
        const month = today.getMonth() + 1; // 0-indexed
        const day = today.getDate();

        // If it's February 26th
        if (month === 2 && day === 26) {
            // Auto-trigger celebration after a delay
            setTimeout(() => {
                launchConfetti();
                createHeartRain();
            }, 3000);
        }
    }

    checkBirthday();

    // ============================================
    // CONSOLE MESSAGE
    // ============================================
    console.log('%c♡ Happy Birthday, My Love! ♡', 'color: #E08F95; font-size: 24px; font-family: cursive;');
    console.log('%cMade with love by Joseph - 2026', 'color: #FFB6C1; font-size: 14px;');
});

// ============================================
// PREVENT RIGHT-CLICK ON IMAGES (OPTIONAL)
// ============================================
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});
