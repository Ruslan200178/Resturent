 // Mobile Navigation Toggle
        const mobileToggle = document.getElementById('mobileToggle');
        const mainNav = document.getElementById('mainNav');
        const header = document.getElementById('header');
        const floatingButtonsContainer = document.getElementById('floatingButtonsContainer');
        
        mobileToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            mobileToggle.querySelector('i').classList.toggle('fa-bars');
            mobileToggle.querySelector('i').classList.toggle('fa-times');
        });
        
        // Close mobile menu when clicking a link
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    mobileToggle.querySelector('i').classList.remove('fa-times');
                    mobileToggle.querySelector('i').classList.add('fa-bars');
                }
            });
        });
        
        // Header scroll effect
        const backToTopBtn = document.getElementById('backToTop');
        const mapSection = document.getElementById('location');
        
        // Function to check if user is in map section
        function isInMapSection() {
            const rect = mapSection.getBoundingClientRect();
            return rect.top <= window.innerHeight && rect.bottom >= 0;
        }
        
        // Function to check if user is interacting with map
        function isMouseOverMap(event) {
            const mapContainer = document.querySelector('.map-container');
            if (!mapContainer) return false;
            
            const rect = mapContainer.getBoundingClientRect();
            return (
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom
            );
        }
        
        // Function to adjust button position based on map interaction
        function adjustButtonPosition() {
            if (isInMapSection()) {
                document.body.classList.add('map-section-active');
            } else {
                document.body.classList.remove('map-section-active');
            }
        }
        
        window.addEventListener('scroll', function() {
            // Header scroll effect
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Back to Top button visibility
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
            
            // Adjust button position when in map section
            adjustButtonPosition();
            
            // Update active nav link based on scroll position
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('nav a');
            
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= (sectionTop - 150)) {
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
        
        // Back to Top functionality
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Floating reservation button
        const floatingReservation = document.getElementById('floatingReservation');
        floatingReservation.addEventListener('click', function() {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            document.getElementById('name').focus();
        });
        
        // Monitor mouse position to adjust buttons when hovering over map
        document.addEventListener('mousemove', function(event) {
            if (isMouseOverMap(event) && isInMapSection()) {
                floatingButtonsContainer.style.opacity = '0.3';
                floatingButtonsContainer.style.transform = 'translateX(20px)';
            } else {
                floatingButtonsContainer.style.opacity = '1';
                floatingButtonsContainer.style.transform = 'translateX(0)';
            }
        });
        
        // Monitor map iframe interactions
        const mapIframe = document.querySelector('.map-container iframe');
        if (mapIframe) {
            // Add event listener for when iframe gets focus
            mapIframe.addEventListener('mouseenter', function() {
                floatingButtonsContainer.style.opacity = '0.3';
                floatingButtonsContainer.style.transform = 'translateX(20px)';
            });
            
            mapIframe.addEventListener('mouseleave', function() {
                floatingButtonsContainer.style.opacity = '1';
                floatingButtonsContainer.style.transform = 'translateX(0)';
            });
        }
        
        // Menu Category Filtering with animation
        const categoryBtns = document.querySelectorAll('.category-btn');
        const menuItems = document.querySelectorAll('.menu-item');
        
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                categoryBtns.forEach(button => button.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                
                // Animate out all items
                menuItems.forEach(item => {
                    item.classList.remove('visible');
                    setTimeout(() => {
                        if (category === 'all' || item.getAttribute('data-category') === category) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.classList.add('visible');
                            }, 50);
                        } else {
                            item.style.display = 'none';
                        }
                    }, 300);
                });
            });
        });
        
        // Scroll animations for menu items
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        // Observe menu items for scroll animations
        document.querySelectorAll('.menu-item').forEach(item => {
            observer.observe(item);
        });
        
        // Reservation form submission
        const reservationForm = document.getElementById('reservationForm');
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real implementation, you would send this data to a server
            // For this example, we'll show a success message
            alert('Thank you for your reservation! We will confirm your booking shortly.');
            
            // Reset the form
            reservationForm.reset();
        });
        
        // Initialize with header scrolled check
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        }
        
        // Initialize back to top button visibility
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        }
        
        // Initialize button position adjustment
        adjustButtonPosition();
        
        // Add subtle animation to elements on load
        document.addEventListener('DOMContentLoaded', function() {
            const animatedElements = document.querySelectorAll('.about-img, .feature, .contact-detail');
            
            animatedElements.forEach((element, index) => {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 100);
            });
        });
        
        // Enhanced back to top with keyboard support
        document.addEventListener('keydown', function(e) {
            // Alt + T shortcut for back to top
            if (e.altKey && e.key === 't') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Alt + R shortcut for reservation
            if (e.altKey && e.key === 'r') {
                e.preventDefault();
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                document.getElementById('name').focus();
            }
        });
        
        // Make buttons temporarily hide when map is clicked/touched
        document.querySelector('.map-container').addEventListener('click', function() {
            floatingButtonsContainer.style.opacity = '0.1';
            floatingButtonsContainer.style.transform = 'translateX(30px)';
            
            // Restore after 3 seconds
            setTimeout(() => {
                if (!isMouseOverMap({clientX: 0, clientY: 0})) {
                    floatingButtonsContainer.style.opacity = '1';
                    floatingButtonsContainer.style.transform = 'translateX(0)';
                }
            }, 3000);
        });
        
        // Touch events for mobile
        document.querySelector('.map-container').addEventListener('touchstart', function() {
            floatingButtonsContainer.style.opacity = '0.1';
            floatingButtonsContainer.style.transform = 'translateX(30px)';
        });
        
        document.querySelector('.map-container').addEventListener('touchend', function() {
            setTimeout(() => {
                floatingButtonsContainer.style.opacity = '1';
                floatingButtonsContainer.style.transform = 'translateX(0)';
            }, 2000);
        });