/* ==============================================
   SCRIPT D'ANIMATIONS - Cadeau pour Eveil
   16 ans - 30 Mai 2026
   ============================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ========== ÉLÉMENTS DOM ==========
    const welcomeScreen = document.getElementById('welcomeScreen');
    const messageScreen = document.getElementById('messageScreen');
    const revealButton = document.getElementById('revealButton');
    const backButton = document.getElementById('backButton');
    const goldParticlesContainer = document.getElementById('goldParticles');
    const fallingPetalsContainer = document.getElementById('fallingPetals');
    
    // ========== CRÉATION PARTICULES D'OR ==========
    function createGoldParticles() {
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('gold-particle');
            
            const size = Math.random() * 4 + 2;
            const startX = Math.random() * 100;
            const duration = Math.random() * 8 + 6;
            const delay = Math.random() * 10;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${startX}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            
            goldParticlesContainer.appendChild(particle);
        }
    }
    
    // ========== CRÉATION PÉTALES TOMBANTS ==========
    function createFallingPetals() {
        const petalEmojis = ['🌸', '💮', '🌺', '✿', '🌷', '🪷', '💐'];
        const petalCount = 20;
        
        function spawnPetal() {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            
            const emoji = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
            const startX = Math.random() * 100;
            const duration = Math.random() * 10 + 8;
            const size = Math.random() * 10 + 15;
            const rotationStart = Math.random() * 360;
            
            petal.textContent = emoji;
            petal.style.left = `${startX}%`;
            petal.style.fontSize = `${size}px`;
            petal.style.animationDuration = `${duration}s`;
            petal.style.transform = `rotate(${rotationStart}deg)`;
            
            fallingPetalsContainer.appendChild(petal);
            
            // Supprimer après animation
            setTimeout(() => {
                if (petal.parentNode) {
                    petal.remove();
                }
            }, duration * 1000 + 500);
        }
        
        // Spawn initial
        for (let i = 0; i < petalCount; i++) {
            setTimeout(() => {
                spawnPetal();
            }, Math.random() * 3000);
        }
        
        // Spawn continu
        setInterval(() => {
            if (fallingPetalsContainer.children.length < 30) {
                spawnPetal();
            }
        }, 2000);
    }
    
    // ========== AFFICHER LE MESSAGE ==========
    function revealMessage() {
        // Animation de sortie
        welcomeScreen.style.animation = 'fadeOutDown 0.6s ease forwards';
        
        setTimeout(() => {
            welcomeScreen.classList.add('hidden');
            welcomeScreen.style.animation = '';
            
            // Afficher le message
            messageScreen.classList.remove('hidden');
            messageScreen.style.animation = 'fadeInUp 0.8s ease forwards';
            
            // Ajouter un burst de pétales
            createPetalBurst();
            
            // Scroll to top si nécessaire
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500);
    }
    
    // ========== REVENIR À L'ACCUEIL ==========
    function goBack() {
        messageScreen.style.animation = 'fadeOutDown 0.6s ease forwards';
        
        setTimeout(() => {
            messageScreen.classList.add('hidden');
            messageScreen.style.animation = '';
            
            welcomeScreen.classList.remove('hidden');
            welcomeScreen.style.animation = 'fadeInUp 0.8s ease forwards';
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 500);
    }
    
    // ========== BURST DE PÉTALES ==========
    function createPetalBurst() {
        const burstEmojis = ['✨', '💖', '🌸', '🌟', '💫', '🎀', '💝', '🦋', '💎', '🎉'];
        
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const burstPetal = document.createElement('div');
                burstPetal.classList.add('petal');
                
                const emoji = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
                const startX = 40 + Math.random() * 20; // Centre-ish
                const duration = Math.random() * 4 + 3;
                const size = Math.random() * 20 + 18;
                
                burstPetal.textContent = emoji;
                burstPetal.style.left = `${startX}%`;
                burstPetal.style.fontSize = `${size}px`;
                burstPetal.style.animationDuration = `${duration}s`;
                burstPetal.style.top = '30%';
                burstPetal.style.animationName = 'burstOut';
                
                fallingPetalsContainer.appendChild(burstPetal);
                
                setTimeout(() => {
                    if (burstPetal.parentNode) {
                        burstPetal.remove();
                    }
                }, duration * 1000 + 500);
            }, i * 60);
        }
    }
    
    // ========== KEYFRAMES SUPPLÉMENTAIRES ==========
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes fadeOutDown {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(30px);
            }
        }
        
        @keyframes burstOut {
            0% {
                transform: translate(0, 0) scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translate(
                    ${Math.random() > 0.5 ? '' : '-'}${Math.random() * 200 + 50}px, 
                    ${Math.random() * 300 + 100}px
                ) scale(0.2) rotate(${Math.random() * 720}deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styleSheet);
    
    // ========== EVENT LISTENERS ==========
    revealButton.addEventListener('click', revealMessage);
    backButton.addEventListener('click', goBack);
    
    // ========== TOUCHE CLAVIER (optionnel) ==========
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !welcomeScreen.classList.contains('hidden')) {
            revealMessage();
        } else if (e.key === 'Escape' && !messageScreen.classList.contains('hidden')) {
            goBack();
        }
    });
    
    // ========== INITIALISATION ==========
    createGoldParticles();
    createFallingPetals();
    
    // ========== EFFET SONORE SUBTIL (optionnel, commenté) ==========
    // Décommente si tu veux un petit son au clic
    /*
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playChime() {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1);
        
        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + 1);
    }
    
    revealButton.addEventListener('click', () => {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        playChime();
    });
    */
    
    console.log('%c💝 Joyeux Anniversaire Eveil ! 💝', 'font-size: 20px; color: #d4a574;');
    console.log('%cUn cadeau fait avec tout mon cœur - Ton grand frère Roy', 'font-size: 14px; color: #e8b4b8;');
    console.log('%c✨ 16 ans - 30 Mai 2026 ✨', 'font-size: 14px; color: #f4d0a3;');
});