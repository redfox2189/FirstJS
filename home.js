document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('menuBtn');
    const content = document.getElementById('content');

    if (!btn || !content) return;

    // Toggle `open` class to animate via CSS. Update ARIA attributes for accessibility.
    btn.addEventListener('click', () => {
        const isOpen = content.classList.toggle('open');
        content.setAttribute('aria-hidden', String(!isOpen));
        btn.setAttribute('aria-expanded', String(isOpen));
    });

    // Optional: close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!content.classList.contains('open')) return;
        const target = e.target;
        if (target === btn || content.contains(target)) return;
        content.classList.remove('open');
        content.setAttribute('aria-hidden', 'true');
        btn.setAttribute('aria-expanded', 'false');
    });
});