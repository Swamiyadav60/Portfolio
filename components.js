// Additional utility functions and components

// Smooth scroll utility
const smoothScrollTo = (elementId, offset = 80) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
};

// Form validation utility
const validateForm = (formData) => {
  const errors = {};
  
  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  }
  
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Please enter a valid email';
  }
  
  if (!formData.subject.trim()) {
    errors.subject = 'Subject is required';
  }
  
  if (!formData.message.trim()) {
    errors.message = 'Message is required';
  } else if (formData.message.length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }
  
  return errors;
};

// Animation utilities
const addScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe all sections and cards
  const elementsToAnimate = document.querySelectorAll('.section, .project-card, .skill-category, .achievement-item');
  elementsToAnimate.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
};

// Theme persistence (sandbox-safe implementation)
const getThemePreference = () => {
  // In a real app, this would check persistent storage
  // For sandbox environment, return default
  return 'light';
};

const setThemePreference = (theme) => {
  // In a real app, this would save to persistent storage
  // For sandbox environment, just update DOM
  document.documentElement.setAttribute('data-theme', theme);
};

// Project filtering utility
const filterProjects = (projects, category) => {
  if (category === 'all') {
    return projects;
  }
  return projects.filter(project => project.category === category);
};

// Contact form submission utility
const submitContactForm = async (formData) => {
  // In a real app, this would send data to a backend
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Message sent successfully!' });
    }, 1000);
  });
};

// Mobile menu utilities
const toggleMobileMenu = (isOpen, setIsOpen) => {
  setIsOpen(!isOpen);
  
  // Prevent body scroll when menu is open
  if (!isOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
};

// Keyboard navigation utility
const addKeyboardNavigation = () => {
  document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
      const menuToggle = document.querySelector('.mobile-menu-toggle');
      const menu = document.querySelector('.nav-menu');
      if (menu && menu.classList.contains('open')) {
        menuToggle.click();
      }
    }
    
    // Arrow keys for project navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const activeFilter = document.querySelector('.filter-btn.active');
      if (activeFilter) {
        const allFilters = document.querySelectorAll('.filter-btn');
        const currentIndex = Array.from(allFilters).indexOf(activeFilter);
        let nextIndex;
        
        if (e.key === 'ArrowLeft') {
          nextIndex = currentIndex > 0 ? currentIndex - 1 : allFilters.length - 1;
        } else {
          nextIndex = currentIndex < allFilters.length - 1 ? currentIndex + 1 : 0;
        }
        
        allFilters[nextIndex].click();
      }
    }
  });
};

// Performance optimization utilities
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Export utilities (in a module environment)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    smoothScrollTo,
    validateForm,
    addScrollAnimations,
    getThemePreference,
    setThemePreference,
    filterProjects,
    submitContactForm,
    toggleMobileMenu,
    addKeyboardNavigation,
    debounce,
    throttle
  };
}