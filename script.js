// Mobile menu toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex', !isHidden);
        menuBtn.setAttribute('aria-expanded', String(!isHidden));
        if (menuIcon) {
            menuIcon.className = isHidden ? 'ph ph-list text-2xl' : 'ph ph-x text-2xl';
        }
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            menuBtn.setAttribute('aria-expanded', 'false');
            if (menuIcon) {
                menuIcon.className = 'ph ph-list text-2xl';
            }
        });
    });
}

// Scroll reveal observer
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));