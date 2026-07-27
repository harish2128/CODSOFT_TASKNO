document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Navigation Scroll Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isOpened = navMenu.classList.contains('active');
      mobileToggle.innerHTML = isOpened ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
      lucide.createIcons();
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
      });
    });
  }

  // 4. Modal Triggers & Management
  window.openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Disable page scrolling
    }
  };

  window.closeModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = ''; // Enable page scrolling
    }
  };

  window.switchModal = (oldModalId, newModalId) => {
    closeModal(oldModalId);
    setTimeout(() => {
      openModal(newModalId);
    }, 200);
  };

  // Close modal when clicking outside content container
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });

  // 5. File Upload Feedback
  const fileInput = document.getElementById('file-upload-cv');
  const fileLabel = document.getElementById('file-upload-label');
  if (fileInput && fileLabel) {
    fileInput.addEventListener('change', (e) => {
      const fileName = e.target.files[0]?.name;
      if (fileName) {
        fileLabel.innerHTML = `Selected File: <strong style="color: var(--primary-color);">${fileName}</strong>`;
      } else {
        fileLabel.textContent = 'Drag & Drop CV or Click to Browse';
      }
    });
  }

  // 6. Toast Notification Helper
  const toast = document.getElementById('toast-message');
  const toastText = document.getElementById('toast-text');
  const toastIcon = document.getElementById('toast-icon');

  window.showToast = (message, type = 'info') => {
    if (!toast) return;
    toastText.textContent = message;
    
    // Clear old classes
    toast.className = 'toast';
    
    if (type === 'success') {
      toast.classList.add('success');
      toastIcon.innerHTML = '<i data-lucide="check-circle-2" class="success-icon"></i>';
    } else {
      toastIcon.innerHTML = '<i data-lucide="info" class="info-icon"></i>';
    }
    
    lucide.createIcons();
    toast.classList.add('active');
    
    // Auto hide after 4 seconds
    setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  };

  // 7. Form Submissions Hooks
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      closeModal('login-modal');
      showToast(`Welcome back, ${email.split('@')[0]}!`, 'success');
      loginForm.reset();
    });
  }

  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('register-name').value;
      closeModal('register-modal');
      showToast(`Account successfully created for ${name}!`, 'success');
      registerForm.reset();
    });
  }

  const resumeForm = document.getElementById('resume-form');
  if (resumeForm) {
    resumeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('resume-name').value;
      closeModal('resume-modal');
      showToast(`Resume uploaded successfully! Recruiter matching is active for ${name}.`, 'success');
      resumeForm.reset();
      if (fileLabel) fileLabel.textContent = 'Drag & Drop CV or Click to Browse';
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you for subscribing to our career newsletter!', 'success');
      newsletterForm.reset();
    });
  }

  // 8. Dynamic Job Card Filter Search
  const searchForm = document.getElementById('search-form');
  const jobCards = document.querySelectorAll('.job-card');
  const jobsGrid = document.getElementById('jobs-grid');

  // Insert a "no jobs found" container
  const noJobsMsg = document.createElement('div');
  noJobsMsg.className = 'testimonial-card';
  noJobsMsg.style.gridColumn = '1 / -1';
  noJobsMsg.style.display = 'none';
  noJobsMsg.style.padding = '3rem 1.5rem';
  noJobsMsg.innerHTML = `
    <div style="font-size: 2.5rem; color: var(--secondary-color); margin-bottom: 1rem;"><i data-lucide="alert-circle" style="width: 48px; height: 48px;"></i></div>
    <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">No Opportunities Found</h3>
    <p style="color: var(--text-slate-muted); max-width: 450px; margin: 0 auto;">We couldn't find any matches. Please try widening your keywords or selecting another category.</p>
  `;
  if (jobsGrid) {
    jobsGrid.appendChild(noJobsMsg);
  }

  const filterJobs = (keyword = '', location = '', category = '') => {
    keyword = keyword.toLowerCase().trim();
    location = location.toLowerCase().trim();
    category = category.toLowerCase().trim();
    
    let visibleCount = 0;
    
    jobCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const company = card.querySelector('.job-meta-row').textContent.toLowerCase();
      const jobLoc = card.querySelector('.job-meta-item:nth-child(2)').textContent.toLowerCase();
      const jobCategory = card.getAttribute('data-category').toLowerCase();
      
      const matchesKeyword = !keyword || title.includes(keyword) || company.includes(keyword);
      const matchesLocation = !location || jobLoc.includes(location);
      const matchesCategory = !category || jobCategory === category;
      
      if (matchesKeyword && matchesLocation && matchesCategory) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (visibleCount === 0) {
      noJobsMsg.style.display = 'flex';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    } else {
      noJobsMsg.style.display = 'none';
    }

    // Synchronize Filter Tab styles (remove active from all tabs unless search maps directly to one)
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const btnFilter = btn.getAttribute('data-filter').toLowerCase();
      if (category && btnFilter === category) {
        btn.classList.add('active');
      } else if (!category && btnFilter === 'all') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  };

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleVal = document.getElementById('search-title').value;
      const locVal = document.getElementById('search-location').value;
      const catVal = document.getElementById('search-category').value;
      
      filterJobs(titleVal, locVal, catVal);
      showToast('Search filters updated.', 'info');
      
      // Scroll to job listings section smoothly
      const targetSec = document.getElementById('jobs-section');
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 9. Tab Filters Clicking
  document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      
      // Update inputs
      const catSelect = document.getElementById('search-category');
      if (catSelect) {
        catSelect.value = filter === 'all' ? '' : filter;
      }
      
      filterJobs('', '', filter === 'all' ? '' : filter);
    });
  });

  // Category Grid helper
  window.filterByCategory = (category) => {
    const catSelect = document.getElementById('search-category');
    if (catSelect) {
      catSelect.value = category;
    }
    filterJobs('', '', category);
  };

  // Trigger Apply Mock Button
  window.triggerApply = (jobTitle, company) => {
    showToast(`Application successfully sent for ${jobTitle} at ${company}!`, 'success');
  };

  // 10. Scroll Statistics Increment Animation
  const statsElements = document.querySelectorAll('.stat-num');
  
  const animateStats = (el) => {
    const targetVal = parseInt(el.getAttribute('data-val'));
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const countTo = targetVal;
    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // ease-out quadratic progress
      const easeValue = progress * (2 - progress);
      const currentVal = Math.round(easeValue * countTo);

      if (currentVal >= targetVal) {
        el.textContent = targetVal + (targetVal >= 100 ? '+' : '%');
        clearInterval(counter);
      } else {
        el.textContent = currentVal + (targetVal >= 100 ? '+' : '%');
      }
    }, frameDuration);
  };

  const observerOptions = {
    threshold: 0.5,
    root: null
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStats(entry.target);
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  statsElements.forEach(el => observer.observe(el));

  // 11. Testimonials Slide Carousel
  const track = document.getElementById('carousel-track');
  const dots = document.querySelectorAll('.carousel-dot');
  let currentSlide = 0;
  
  window.gotoSlide = (slideIndex) => {
    if (!track) return;
    currentSlide = slideIndex;
    
    // Shift track container
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    // Sync dots
    dots.forEach((dot, index) => {
      if (index === slideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  // Optional: Auto slider
  setInterval(() => {
    if (track) {
      currentSlide = (currentSlide + 1) % 3;
      gotoSlide(currentSlide);
    }
  }, 7000); // every 7 seconds
});
