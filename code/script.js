document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const proposalContent = document.getElementById('proposal-content');
    const successContent = document.getElementById('success-content');
    const container = document.querySelector('.container');

    // "No" button evasion logic
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('click', moveButton);

    function moveButton() {
        const containerRect = container.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();

        // Calculate maximum allowed positions within the viewport/container
        // Using window.innerWidth/Height to ensure it stays on screen but giving it some padding
        const maxX = window.innerWidth - btnRect.width - 20;
        const maxY = window.innerHeight - btnRect.height - 20;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.position = 'fixed'; // Use fixed to position relative to window
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    }

    // "Yes" button celebration logic
    yesBtn.addEventListener('click', () => {
        proposalContent.classList.add('hidden');
        successContent.classList.remove('hidden');
        createConfetti();
    });

    // Create floating hearts background
    function createHearts() {
        const heartBg = document.querySelector('.heart-bg');
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's';

        heartBg.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }

    setInterval(createHearts, 300);

    // Confetti Effect
    function createConfetti() {
        const colors = ['#ff0000', '#ff4d6d', '#ff8fa3', '#ffd700', '#ffffff'];

        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            // Random shapes
            const isHeart = Math.random() > 0.5;
            confetti.innerHTML = isHeart ? '❤️' : '🎉';
            if (!isHeart) {
                confetti.style.width = Math.random() * 10 + 5 + 'px';
                confetti.style.height = Math.random() * 5 + 5 + 'px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.innerHTML = ''; // Clear text for colored rectangles
            }

            confetti.style.position = 'fixed';

            // Start from center
            confetti.style.left = '50vw';
            confetti.style.top = '50vh';

            confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
            confetti.style.zIndex = '1000';

            // Explosion physics
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 800 + 200; // Random spread distance
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            const rotation = Math.random() * 720;

            confetti.animate([
                { transform: 'translate(0, 0) rotate(0)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) rotate(${rotation}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                fill: 'forwards'
            });

            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }
    }
});
