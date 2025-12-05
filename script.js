document.addEventListener('DOMContentLoaded', () => {
    
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    
    window.scrollTo(0, 0);

    window.onbeforeunload = function () {
        window.scrollTo(0, 0);
    };

    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    const logo = document.getElementById('logoClick');

    if(logo) {
        logo.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
        
        const icon = menuToggle.querySelector('.material-icons-round');
        if (nav.classList.contains('open')) {
            icon.textContent = 'close';
        } else {
            icon.textContent = 'menu';
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function () {
            nav.classList.remove('open');
            const icon = menuToggle.querySelector('.material-icons-round');
            icon.textContent = 'menu';
        });
    });

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150; 
            const sectionHeight = section.clientHeight;
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = '#' + section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === current) {
                link.classList.add('active');
            }
        });
    });
});