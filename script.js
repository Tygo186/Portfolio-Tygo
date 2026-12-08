const glow = document.querySelector('.glow');

    // Update positie bij muisbeweging
    document.addEventListener('mousemove', (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
    });