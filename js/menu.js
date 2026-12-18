const burgerBtn = document.getElementById('burgerBtn');
        const mobileNav = document.getElementById('mobileNav');

        // Ouvre ou ferme le menu au clic sur le bouton burger
        burgerBtn.addEventListener('click', () => {
            const isOpen = mobileNav.classList.toggle('open');
            burgerBtn.classList.toggle('active', isOpen);
            burgerBtn.setAttribute('aria-expanded', isOpen);
        });

        // Ferme automatiquement le menu lorsqu'on clique sur un lien
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                burgerBtn.classList.remove('active');
                burgerBtn.setAttribute('aria-expanded', 'false');
            });
        });