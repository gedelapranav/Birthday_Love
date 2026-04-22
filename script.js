document.addEventListener("DOMContentLoaded", () => {
    // 1. Create floating hearts/butterflies/stars
    const container = document.getElementById('particles-container');
    const items = ['💖', '🦋', '✨', '🌸', '❤️', '🥰', '🌹'];
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomly pick an item
        const item = items[Math.floor(Math.random() * items.length)];
        particle.innerText = item;
        
        // Random sizing and positioning
        const size = Math.random() * 2 + 0.8; // 0.8rem to 2.8rem
        particle.style.fontSize = `${size}rem`;
        
        particle.style.left = `${Math.random() * 100}vw`;
        
        // Random duration and delay
        const duration = Math.random() * 12 + 6; // 6s to 18s
        particle.style.animationDuration = `${duration}s`;
        
        const delay = Math.random() * 5;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
        
        // Cleanup after animation
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }
    
    // Create initial set of particles
    for (let i = 0; i < 40; i++) {
        setTimeout(createParticle, Math.random() * 4000);
    }
    
    // Keep generating particles
    setInterval(createParticle, 400);

    // 2. Scroll Animation observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelector('.glass-card').classList.add('visible');
                // Start typing animation for text cards
                const textCard = entry.target.querySelector('.text-card p');
                if (textCard && !textCard.hasAttribute('data-typed')) {
                    typeWriter(textCard);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden-section').forEach(section => {
        observer.observe(section);
    });

    // 3. Scroll Progress Bar
    const progressBar = document.getElementById('progress-bar');
    const loveLevel = document.getElementById('love-level');
    
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
        loveLevel.textContent = `Love Level: ${Math.round(scrollPercent)}%`;
        
        // Change background gradient based on scroll
        const body = document.body;
        const intensity = Math.min(scrollPercent / 100, 1);
        body.style.background = `linear-gradient(135deg, 
            rgba(255, 204, 213, ${0.8 + intensity * 0.2}), 
            rgba(255, 179, 193, ${0.9 + intensity * 0.1}), 
            rgba(255, 143, 163, ${0.7 + intensity * 0.3}))`;
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress(); // Initial call

    // 4. Parallax Effect
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-bg');
        
        parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
    
    window.addEventListener('scroll', updateParallax);

    // 5. Typewriter Effect
    function typeWriter(element) {
        const text = element.textContent;
        element.textContent = '';
        element.setAttribute('data-typed', 'true');
        let i = 0;
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, 30); // Adjust speed here
            }
        }
        type();
    }

    // 6. Interactive Heart
    const heart = document.getElementById('open-heart');
    const secretMessage = document.getElementById('secret-message');
    let isOpen = false;

    heart.addEventListener('click', () => {
        if (!isOpen) {
            secretMessage.classList.add('revealed');
            heart.style.transform = "scale(1.5) rotate(10deg)";
            heart.innerText = "💘";
            // Create a burst of hearts
            for(let i=0; i<30; i++) {
                setTimeout(createParticle, Math.random() * 500);
            }
            isOpen = true;
        } else {
            secretMessage.classList.remove('revealed');
            heart.innerText = "❤️";
            heart.style.transform = "scale(1) rotate(0deg)";
            isOpen = false;
        }
    });

    // 7. Mouse Following Hearts
    let mouseHearts = [];
    const maxMouseHearts = 5;
    
    document.addEventListener('mousemove', (e) => {
        if (mouseHearts.length < maxMouseHearts) {
            const heart = document.createElement('div');
            heart.classList.add('mouse-heart');
            heart.innerText = '💖';
            heart.style.left = e.clientX + 'px';
            heart.style.top = e.clientY + 'px';
            document.body.appendChild(heart);
            mouseHearts.push(heart);
            
            // Animate and remove
            setTimeout(() => {
                heart.style.transform = 'translateY(-100px) scale(0)';
                heart.style.opacity = '0';
                setTimeout(() => {
                    heart.remove();
                    mouseHearts = mouseHearts.filter(h => h !== heart);
                }, 1000);
            }, 100);
        }
    });
});
