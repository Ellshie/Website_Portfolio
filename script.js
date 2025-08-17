//Navigation bar active link
  const navLinks = document.querySelectorAll('.navbar a');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Remove active class from all links
      navLinks.forEach(nav => nav.classList.remove('active'));
      
      // Add active class to clicked link
      link.classList.add('active');
    });
  });

// About Section mini navbar
var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname){
  for(tablink of tablinks){
      tablink.classList.remove("active-link");
  }
  for(tabcontent of tabcontents){
      tabcontent.classList.remove("active-tab");
}
  event.currentTarget.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
} 


//to download cv
document.getElementById('download-cv').addEventListener('click', function() {
  
  var cvUrl = 'https://drive.google.com/file/d/1wUg99NstMAkqtxNeu1OzEaZDcXRJq_Fq/view?usp=sharing';
  var cvFileName = 'My Resume (2025).pdf'; 

  var tempLink = document.createElement('a');
  tempLink.href = cvUrl;
  tempLink.setAttribute('download', cvFileName);
  tempLink.click();
});


// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');

};


  // sticky navbar
  let header = document.querySelector('header');

  header.classList.toggle('sticky', window.scrollY > 100);
  
  // remove toggle icon and navbar when click nanbar link (scroll)
  menuIcon.classList.remove('bx-x');
  navbar.classList.remove('active');
  
  // typed js
const typed = new Typed('.multiple-text', {
  strings: ['Digital Specialist', 'Web Developer'],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});


// Scroll reveal
ScrollReveal({
  distance: '80px',
  duration: 2000,
  delay: 200
});


// Portfolio See More Btn
        document.addEventListener('DOMContentLoaded', function() {
            const seeMoreBtn = document.getElementById('see-more-btn');
            const hiddenItems = document.querySelectorAll('.portfolio-box.hidden');
            let isExpanded = false;

            seeMoreBtn.addEventListener('click', function() {
                if (!isExpanded) {
                    // Show hidden items
                    hiddenItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.remove('hidden');
                            item.classList.add('show');
                        }, index * 150); // Stagger the animation
                    });
                    
                    seeMoreBtn.textContent = 'Show Less';
                    isExpanded = true;
                } else {
                    // Hide items
                    hiddenItems.forEach((item) => {
                        item.classList.remove('show');
                        item.classList.add('hidden');
                    });
                    
                    seeMoreBtn.textContent = 'See More';
                    isExpanded = false;
                    
                    // Scroll back to portfolio section
                    document.getElementById('portfolio').scrollIntoView({ 
                        behavior: 'smooth' 
                    });
                }
            });

            // Add loading animation for images
            const portfolioImages = document.querySelectorAll('.portfolio-box img');
            portfolioImages.forEach(img => {
                img.addEventListener('load', function() {
                    this.style.opacity = '1';
                });
            });
        });

// Define the reveal options
const revealOptions = { origin: 'top' };

// Define the elements to reveal
const revealElements = [
  '.home-content', '.heading', '.main-text', '.container', 
  '.home-img', '.about-img', '.about-content', '.portfolio-box', '.contact-wrapper', 
  '.skill-left', '.home-content h1', '.skill-right'
];

// Loop through each element and apply the reveal animation
revealElements.forEach(element => {
  ScrollReveal().reveal(element, revealOptions);
});




//contact form excel
class ContactForm {

            init() {
                this.form.addEventListener('submit', (e) => this.handleSubmit(e));
                
                // Add input validation
                this.addInputValidation();
            }

            addInputValidation() {
                const inputs = this.form.querySelectorAll('input, textarea');
                
                inputs.forEach(input => {
                    input.addEventListener('blur', () => this.validateField(input));
                    input.addEventListener('input', () => this.clearFieldError(input));
                });
            }

            validateField(field) {
                const value = field.value.trim();
                let isValid = true;
                let errorMessage = '';

                switch (field.type) {
                    case 'email':
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(value)) {
                            isValid = false;
                            errorMessage = 'Please enter a valid email address';
                        }
                        break;
                    case 'text':
                        if (value.length < 2) {
                            isValid = false;
                            errorMessage = 'Name must be at least 2 characters';
                        }
                        break;
                    default:
                        if (field.tagName === 'TEXTAREA' && value.length < 10) {
                            isValid = false;
                            errorMessage = 'Message must be at least 10 characters';
                        }
                }

                this.updateFieldStyle(field, isValid, errorMessage);
                return isValid;
            }

            updateFieldStyle(field, isValid, errorMessage) {
                if (isValid) {
                    field.style.borderColor = 'rgba(46, 204, 113, 0.6)';
                } else {
                    field.style.borderColor = 'rgba(231, 76, 60, 0.6)';
                }
            }

            clearFieldError(field) {
                field.style.borderColor = 'rgba(243, 156, 18, 0.3)';
            }

            async handleSubmit(e) {
                e.preventDefault();
                
                // Validate all fields
                const inputs = this.form.querySelectorAll('input, textarea');
                let allValid = true;
                
                inputs.forEach(input => {
                    if (!this.validateField(input)) {
                        allValid = false;
                    }
                });

                if (!allValid) {
                    this.showMessage('Please fix the errors above', 'error');
                    return;
                }

                try {
                    this.setLoadingState(true);
                    this.showMessage('Sending your message...', 'loading');

                    const formData = new FormData(this.form);
                    
                    // Add timestamp
                    formData.append('timestamp', new Date().toLocaleString());

                    const response = await fetch(this.scriptURL, {
                        method: 'POST',
                        body: formData
                    });

                    if (response.ok) {
                        this.showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                        this.form.reset();
                        
                        // Clear field styles
                        inputs.forEach(input => this.clearFieldError(input));
                        
                        // Auto-hide success message after 5 seconds
                        setTimeout(() => {
                            this.hideMessage();
                        }, 5000);
                    } else {
                        throw new Error('Network response was not ok');
                    }
                } catch (error) {
                    console.error('Error:', error);
                    this.showMessage('Failed to send message. Please try again or contact me directly.', 'error');
                } finally {
                    this.setLoadingState(false);
                }
            }

            setLoadingState(isLoading) {
                this.submitBtn.disabled = isLoading;
                this.btnText.textContent = isLoading ? 'Sending...' : 'Send Message';
                
                if (isLoading) {
                    this.submitBtn.style.cursor = 'not-allowed';
                } else {
                    this.submitBtn.style.cursor = 'pointer';
                }
            }

            showMessage(message, type) {
                this.statusMessage.textContent = message;
                this.statusMessage.className = `status-message ${type} show`;
            }

            hideMessage() {
                this.statusMessage.classList.remove('show');
            }
        }

        // Initialize the contact form when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            new ContactForm();
        });

        // Add smooth scrolling animation for better UX
        document.addEventListener('DOMContentLoaded', () => {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            // Observe contact form and info sections
            const elementsToObserve = document.querySelectorAll('.contact-form, .contact-info');
            elementsToObserve.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(el);
            });
        });