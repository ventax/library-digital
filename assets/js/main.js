
        // Sticky header effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Hamburger menu toggle
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');

        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when link is clicked
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Newsletter form handler
        function handleNewsletterSubmit(event) {
            event.preventDefault();
            const email = event.target.querySelector('input[type="email"]').value;
            alert('Terima kasih! Kami akan mengirim newsletter ke ' + email);
            event.target.reset();
        }

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Intersection Observer untuk animasi on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = entry.target.style.animation || 'fadeInUp 0.8s ease-out';
                }
            });
        }, observerOptions);

        // Observe stat cards
        document.querySelectorAll('.stat-card, .book-card, .feature-card, .testimonial-card').forEach(el => {
            observer.observe(el);
        });

        // Interactive navigation: intercept links to katalog.html and show transition
        const overlay = document.getElementById('pageOverlay');

        function showOverlay(text) {
            if (!overlay) return;
            overlay.style.display = 'flex';
            overlay.querySelector('div').textContent = text || 'Memuat...';
            // force reflow then add class to animate opacity
            void overlay.offsetWidth;
            overlay.classList.add('show');
        }

        function hideOverlay() {
            if (!overlay) return;
            overlay.classList.remove('show');
            setTimeout(() => overlay.style.display = 'none', 380);
        }

        // Attach enhanced click handlers to katalog links and CTA buttons
        function bindInteractiveNav() {
            const targets = document.querySelectorAll('a[href$="katalog.html"], a.btn-cta[href*="katalog.html"]');
            targets.forEach(el => {
                el.addEventListener('click', function (e) {
                    // Only intercept left-clicks without modifier keys
                    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();

                    // quick visual feedback on the clicked element
                    el.classList.add('click-feedback');
                    setTimeout(() => el.classList.remove('click-feedback'), 220);

                    // show overlay and navigate after short delay
                    showOverlay('Memuat katalog...');
                    setTimeout(() => {
                        window.location.href = el.getAttribute('href');
                    }, 420);
                });
            });
        }

        // Bind on DOM ready and also in case nav is updated dynamically
        bindInteractiveNav();