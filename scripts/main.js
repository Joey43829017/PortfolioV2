/**
 * Portfolio Scripts
 * Contact form validation and basic interactivity
 */

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
});

/**
 * Initialize contact form with validation
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  
  if (!form) return;

  // Email validation regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validate fields
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    // Email validation
    if (!emailPattern.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Name must be 2-50 characters
    if (name.length < 2 || name.length > 50) {
      alert('Name must be between 2 and 50 characters.');
      return;
    }

    // Message must be at least 10 characters
    if (message.length < 10) {
      alert('Message must be at least 10 characters long.');
      return;
    }

    // Success - open email client
    const subject = encodeURIComponent('Portfolio Website Contact Form');
    const body = encodeURIComponent(
      `Name: ${name}\n\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:kozlowski.109@osu.edu?subject=${subject}&body=${body}`;
  });
}

/**
 * Smooth scroll for navigation links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

/**
 * Simple scroll spy to highlight active nav item
 */
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  let current = '';
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 150;
    
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});
