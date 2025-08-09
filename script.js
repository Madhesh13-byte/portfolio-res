// 🚀 Enhanced Portfolio JavaScript

// Theme removed - using lime green theme only

// 🔝 Back to Top Functionality
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// 📧 Web3Forms Contact Form
const contactForm = document.querySelector('.quick-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    
    showDiceLoader();
    
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      hideDiceLoader();
      if (data.success) {
        showNotification('Message sent successfully! ✓', 'success', true);
        this.reset();
      } else {
        showNotification('Failed to send message. Please try again.', 'error');
      }
    })
    .catch(error => {
      hideDiceLoader();
      showNotification('Network error. Please try again. 🚫', 'error', true);
    });
  });
}

// 🔔 Enhanced Notification System with Progress Bar
function showNotification(message, type = 'info', showProgress = false) {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
      <span>${message}</span>
      <button class="notification-close">&times;</button>
    </div>
    ${showProgress ? '<div class="notification-progress"><div class="progress-bar"></div></div>' : ''}
  `;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#00ff00' : type === 'error' ? '#dc3545' : '#17a2b8'};
    color: ${type === 'success' ? '#000' : '#fff'};
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 300px;
    overflow: hidden;
  `;
  
  // Add progress bar styles if needed
  if (showProgress) {
    const progressStyles = `
      .notification-progress {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: rgba(255,255,255,0.3);
      }
      .progress-bar {
        height: 100%;
        background: rgba(255,255,255,0.8);
        width: 0%;
        transition: width 3s linear;
      }
    `;
    
    if (!document.querySelector('#progress-styles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'progress-styles';
      styleSheet.textContent = progressStyles;
      document.head.appendChild(styleSheet);
    }
  }
  
  // Add to page
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
    
    // Start progress bar animation if enabled
    if (showProgress) {
      const progressBar = notification.querySelector('.progress-bar');
      if (progressBar) {
        setTimeout(() => {
          progressBar.style.width = '100%';
        }, 100);
      }
    }
  }, 100);
  
  // Close functionality
  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.addEventListener('click', () => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => notification.remove(), 300);
  });
  
  // Auto remove based on progress bar or default timing
  const autoRemoveTime = showProgress ? 3000 : 5000;
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => notification.remove(), 300);
    }
  }, autoRemoveTime);
}

// 🎯 Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const yOffset = -70;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

// 🎨 Intersection Observer for Animations
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill cards on mobile
      if (entry.target.classList.contains('skill-card') && window.innerWidth <= 768) {
        if (entry.isIntersecting) {
          // Remove animate from all skill cards
          document.querySelectorAll('.skill-card').forEach(c => c.classList.remove('animate'));
          // Add animate to current card
          entry.target.classList.add('animate');
        }
      }
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.skill-card, .project-card, .student-contact-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// 📊 Skill Progress Animation
function animateSkillBars() {
  const skillCards = document.querySelectorAll('.skill-card');
  
  skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const progressBars = card.querySelectorAll('.progress-fill');
      progressBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
      });
    });
    
    card.addEventListener('mouseleave', () => {
      const progressBars = card.querySelectorAll('.progress-fill');
      progressBars.forEach(bar => {
        bar.style.width = '0%';
      });
    });
  });
  
  // Mobile scroll observer
  if (window.innerWidth <= 768) {
    window.addEventListener('scroll', () => {
      skillCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
        
        if (isVisible) {
          skillCards.forEach(c => c.classList.remove('active'));
          card.classList.add('active');
        }
      });
    });
  }
}

// Initialize skill bar animations
animateSkillBars();

// 🎪 Carousel Auto-play Enhancement
const carousel = document.querySelector('#projectsCarousel');
if (carousel) {
  // Pause on hover
  carousel.addEventListener('mouseenter', () => {
    const carouselInstance = bootstrap.Carousel.getInstance(carousel);
    if (carouselInstance) {
      carouselInstance.pause();
    }
  });
  
  // Resume on mouse leave
  carousel.addEventListener('mouseleave', () => {
    const carouselInstance = bootstrap.Carousel.getInstance(carousel);
    if (carouselInstance) {
      carouselInstance.cycle();
    }
  });
}

// 🔍 Add Search Functionality (Optional Enhancement)
function addSearchFeature() {
  const searchContainer = document.createElement('div');
  searchContainer.className = 'search-container';
  searchContainer.innerHTML = `
    <input type="text" id="portfolioSearch" placeholder="Search projects, skills..." class="search-input">
    <i class="fas fa-search search-icon"></i>
  `;
  
  // Add search styles
  const searchStyles = `
    .search-container {
      position: relative;
      max-width: 300px;
      margin: 20px auto;
    }
    .search-input {
      width: 100%;
      padding: 12px 40px 12px 16px;
      border: 2px solid var(--border-color);
      border-radius: 25px;
      background: var(--card-bg);
      color: var(--text-color);
      font-size: 14px;
      transition: all 0.3s ease;
    }
    .search-input:focus {
      outline: none;
      border-color: var(--purple-primary);
      box-shadow: 0 0 0 3px rgba(75, 0, 130, 0.1);
    }
    .search-icon {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--purple-primary);
    }
  `;
  
  // Add styles to head
  const styleSheet = document.createElement('style');
  styleSheet.textContent = searchStyles;
  document.head.appendChild(styleSheet);
  
  // Add search to skills section
  const skillsSection = document.querySelector('#skills .container .text-center');
  if (skillsSection) {
    skillsSection.appendChild(searchContainer);
  }
}

// 🎉 Initialize all enhancements
document.addEventListener('DOMContentLoaded', () => {
  // Add loading animation
  const loadingOverlay = document.createElement('div');
  loadingOverlay.className = 'loading-overlay';
  loadingOverlay.innerHTML = '<div class="loader"></div>';
  document.body.appendChild(loadingOverlay);
  
  // Hide loading after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingOverlay.classList.add('hidden');
      setTimeout(() => loadingOverlay.remove(), 500);
    }, 1000);
  });
  
  // Welcome notification disabled for mobile
  if (window.innerWidth > 768) {
    setTimeout(() => {
      showNotification('Welcome to my portfolio! 👋', 'info', true);
    }, 2000);
  }
});

// 🎯 Performance Optimization
// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
  // Handle scroll-based animations here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// 📎 Resume Download Function
function downloadResume() {
  // Create a temporary link element
  const link = document.createElement('a');
  link.href = 'images/madhesh-resume.pdf'; // Update with your actual resume path
  link.download = 'Madhesh_Resume.pdf';
  link.click();
  
  // Show notification
  showNotification('Resume downloaded successfully! 📎', 'success');
}

// ∞ Infinity Loader Functions
function showDiceLoader() {
  const loader = document.createElement('div');
  loader.id = 'dice-loader';
  loader.innerHTML = `
    <div class="infinity-container">
      <div class="infinity-symbol"></div>
      <p>Sending message...</p>
    </div>
  `;
  
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10001;
  `;
  
  const infinityStyles = `
    .infinity-container {
      text-align: center;
      color: #4B0082;
    }
    .infinity-symbol {
      width: 80px;
      height: 40px;
      position: relative;
      margin: 0 auto 20px;
    }
    .infinity-symbol::before,
    .infinity-symbol::after {
      content: '';
      position: absolute;
      width: 40px;
      height: 40px;
      border: 4px solid #4B0082;
      border-radius: 50%;
      animation: infinityRotate 2s infinite linear;
    }
    .infinity-symbol::before {
      left: 0;
      border-right-color: transparent;
    }
    .infinity-symbol::after {
      right: 0;
      border-left-color: transparent;
      animation-direction: reverse;
    }
    @keyframes infinityRotate {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  
  if (!document.querySelector('#dice-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'dice-styles';
    styleSheet.textContent = infinityStyles;
    document.head.appendChild(styleSheet);
  }
  
  document.body.appendChild(loader);
}

function hideDiceLoader() {
  const loader = document.getElementById('dice-loader');
  if (loader) {
    loader.remove();
  }
}

console.log('🚀 Portfolio enhanced successfully!');