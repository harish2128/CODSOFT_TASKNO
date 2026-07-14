document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navContainer = document.getElementById('nav-container');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu visibility on mobile
    if (menuToggle && navContainer) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navContainer.classList.toggle('active');
            
            // Toggle hamburger icon between bars and times (close)
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navContainer.classList.contains('active')) {
                    icon.className = 'fa-solid fa-xmark';
                } else {
                    icon.className = 'fa-solid fa-bars';
                }
            }
        });
    }

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active class from all links and add to clicked one
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            if (navContainer && navContainer.classList.contains('active')) {
                navContainer.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fa-solid fa-bars';
                }
            }
        });
    });

    // Close menu when clicking outside of the nav menu drawer
    document.addEventListener('click', (e) => {
        if (navContainer && navContainer.classList.contains('active')) {
            if (!navContainer.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
                navContainer.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fa-solid fa-bars';
                }
            }
        }
    });

    // Add scroll shrink / shadow effect to header
    const mainHeader = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.style.boxShadow = '0 4px 20px rgba(0,0,0,0.03)';
            mainHeader.style.height = '80px';
        } else {
            mainHeader.style.boxShadow = 'none';
            mainHeader.style.height = '90px';
        }
    });
});
