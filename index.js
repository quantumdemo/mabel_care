 document.addEventListener('DOMContentLoaded', function() {
            // Mobile Navigation
            const navToggle = document.getElementById('navToggle');
            const nav = document.getElementById('nav');
            
            navToggle.addEventListener('click', function() {
                this.classList.toggle('active');
                nav.classList.toggle('active');
            });
            
            // Close mobile menu when clicking a link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navToggle.classList.remove('active');
                    nav.classList.remove('active');
                });
            });
            
            // Sticky Header
            const header = document.querySelector('.header');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
            
            // Theme Toggle
            const themeSwitch = document.getElementById('themeSwitch');
            const savedTheme = localStorage.getItem('theme') || 'light';
            
            // Apply saved theme
            if (savedTheme === 'dark') {
                document.body.setAttribute('data-theme', 'dark');
                themeSwitch.checked = true;
            }
            
            themeSwitch.addEventListener('change', function() {
                if (this.checked) {
                    document.body.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                } else {
                    document.body.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                }
            });
            
            // Typewriter Effect
            const typewriterElement = document.getElementById('typewriter');
            const phrases = [
                "Volunteering to serve humanity",
                "Bringing hope to the less privileged",
                "Empowering widows and orphans",
                "Building a better community",
                "Transforming lives through compassion"
            ];
            let phraseIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let isEnd = false;
            
            function typeWriter() {
                const currentPhrase = phrases[phraseIndex];
                
                if (isDeleting) {
                    typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
                    charIndex++;
                }
                
                if (!isDeleting && charIndex === currentPhrase.length) {
                    isEnd = true;
                    isDeleting = true;
                    setTimeout(typeWriter, 2000);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(typeWriter, 500);
                } else {
                    const speed = isDeleting ? 50 : 100;
                    setTimeout(typeWriter, speed);
                }
            }
            
            // Start typewriter effect after a delay
            setTimeout(typeWriter, 1000);
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Active link highlighting
            const sections = document.querySelectorAll('section');
            window.addEventListener('scroll', function() {
                let current = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    
                    if (pageYOffset >= sectionTop - 200) {
                        current = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            });
            
            // Gallery Lightbox
            const galleryItems = document.querySelectorAll('.gallery-item');
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightboxImage');
            const lightboxCaption = document.getElementById('lightboxCaption');
            const closeLightbox = document.querySelector('.close-lightbox');
            
            galleryItems.forEach(item => {
                item.addEventListener('click', function() {
                    const imgSrc = this.querySelector('img').src;
                    const caption = this.querySelector('h3').textContent;
                    
                    lightboxImg.src = imgSrc;
                    lightboxCaption.textContent = caption;
                    lightbox.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                });
            });
            
            closeLightbox.addEventListener('click', function() {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Enhanced Contact Form Submission for Formspree
            const contactForm = document.getElementById('contactForm');
            const contactBtn = contactForm.querySelector('button[type="submit"]');

            contactForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                // Disable button during submission
                contactBtn.disabled = true;
                contactBtn.classList.add('btn-processing');
                contactBtn.innerHTML = `
                    <span class="btn-text">Sending...</span>
                    <span class="btn-icon">⏳</span>
                `;
                
                try {
                    const formData = new FormData(this);
                    
                    // Add Formspree-specific headers
                    const response = await fetch(this.action, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest' // Important for Formspree
                        }
                    });
                    
                    const result = await response.json();
                    
                    if (response.ok && result.ok) {
                        // Success state
                        contactBtn.classList.remove('btn-processing');
                        contactBtn.classList.add('btn-success', 'btn-animate');
                        contactBtn.innerHTML = `
                            <span class="btn-text">Sent! ✓</span>
                            <span class="btn-icon">✈️</span>
                        `;
                        
                        showConfirmationModal({
                            icon: '✓',
                            title: 'Message Sent!',
                            message: 'Thank you for contacting us. We will respond soon.'
                        });
                        
                        // Reset form after successful submission
                        setTimeout(() => {
                            contactForm.reset();
                            contactBtn.classList.remove('btn-success', 'btn-animate');
                            contactBtn.innerHTML = `
                                <span class="btn-text">Send Message</span>
                                <span class="btn-icon">✉️</span>
                            `;
                            contactBtn.disabled = false;
                        }, 3000);
                        
                        // Optional: Redirect if _next is specified
                        if (formData.get('_next')) {
                            setTimeout(() => {
                                window.location.href = formData.get('_next');
                            }, 3000);
                        }
                    } else {
                        throw new Error(result.error || 'Failed to send message');
                    }
                    
                } catch (error) {
                    // Error state
                    contactBtn.classList.remove('btn-processing');
                    contactBtn.innerHTML = `
                        <span class="btn-text">Error</span>
                        <span class="btn-icon">⚠️</span>
                    `;
                    contactBtn.disabled = false;
                    
                    showConfirmationModal({
                        icon: '⚠️',
                        title: 'Error',
                        message: error.message || 'Failed to send message. Please try again.'
                    });
                }
            });

            // Modal functions remain unchanged
            function showConfirmationModal({icon, title, message}) {
                const modal = document.getElementById('confirmationModal');
                const modalIcon = document.getElementById('modalIcon');
                const modalTitle = document.getElementById('modalTitle');
                const modalMessage = document.getElementById('modalMessage');
                
                modalIcon.innerHTML = icon;
                modalTitle.textContent = title;
                modalMessage.textContent = message;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                document.querySelector('.close-modal').addEventListener('click', closeModal);
                modal.addEventListener('click', function(e) {
                    if (e.target === modal) closeModal();
                });
            }

            function closeModal() {
                document.getElementById('confirmationModal').style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            
            // Scroll Reveal Animation
            const revealElements = document.querySelectorAll('.reveal');
            
            function checkReveal() {
                revealElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    
                    if (elementTop < windowHeight - 100) {
                        element.classList.add('active');
                    }
                });
            }
            
            // Initial check
            checkReveal();
            
            // Check on scroll
            window.addEventListener('scroll', checkReveal);
            
            // Set current year in footer
            document.getElementById('year').textContent = new Date().getFullYear();
        });