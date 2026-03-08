// javascript.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Sticky navbar (already sticky via CSS, but we can add active class)
    window.addEventListener('scroll', () => {
        const header = document.getElementById('navbar');
        header.classList.toggle('scrolled', window.scrollY > 10);
    });

    // Smooth scroll navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Active nav highlighting based on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Reveal animations on scroll (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.service-card, .doctor-card, .about, .testimonial-card, .opd-card, .dept-card, .facility, .quick-card, .news-card, .leader-card, .media-card').forEach(el => {
        observer.observe(el);
    });

    // Counter animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = Math.ceil(target / speed);
                    if (count < target) {
                        counter.innerText = count + inc;
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                counterObserver.unobserve(counter);
            }
        });
    });
    counters.forEach(c => counterObserver.observe(c));

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
            const icon = question.querySelector('i');
            if (icon) icon.classList.toggle('fa-chevron-up');
        });
    });

    // Testimonial slider (simple)
    const slider = document.querySelector('.testimonial-track');
    if (slider) {
        const prev = document.querySelector('.slider-prev');
        const next = document.querySelector('.slider-next');
        let index = 0;
        const total = document.querySelectorAll('.testimonial-card').length;
        next.addEventListener('click', () => {
            if (index < total - 1) index++;
            else index = 0;
            slider.style.transform = `translateX(-${index * 100}%)`;
        });
        prev.addEventListener('click', () => {
            if (index > 0) index--;
            else index = total - 1;
            slider.style.transform = `translateX(-${index * 100}%)`;
        });
        // Auto slide every 5 seconds
        setInterval(() => {
            if (index < total - 1) index++;
            else index = 0;
            slider.style.transform = `translateX(-${index * 100}%)`;
        }, 5000);
    }

    // Back to top button
    const backBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backBtn.style.display = 'block';
        } else {
            backBtn.style.display = 'none';
        }
    });
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Appointment form validation (client side)
    const aptForm = document.getElementById('appointmentForm');
    if (aptForm) {
        aptForm.addEventListener('submit', function(e) {
            const name = aptForm.querySelector('input[name="name"]').value.trim();
            const phone = aptForm.querySelector('input[name="phone"]').value.trim();
            const email = aptForm.querySelector('input[name="email"]').value.trim();
            const date = aptForm.querySelector('input[name="date"]').value;
            const dept = aptForm.querySelector('select[name="department"]').value;
            if (!name || !phone || !email || !date || !dept) {
                e.preventDefault();
                alert('Please fill all required fields.');
            } else if (!/^\S+@\S+\.\S+$/.test(email)) {
                e.preventDefault();
                alert('Enter a valid email.');
            }
        });
    }

    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const name = contactForm.querySelector('input[name="cname"]').value.trim();
            const email = contactForm.querySelector('input[name="cemail"]').value.trim();
            const msg = contactForm.querySelector('textarea[name="cmessage"]').value.trim();
            if (!name || !email || !msg) {
                e.preventDefault();
                alert('Name, email and message are required.');
            } else if (!/^\S+@\S+\.\S+$/.test(email)) {
                e.preventDefault();
                alert('Enter a valid email.');
            }
        });
    }
});