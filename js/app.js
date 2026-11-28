/**
 * AppUI - Central interaction, validation, and accessibility controller
 */

const AppUI = {
  init() {
    this.bindNavigation();
    this.bindModals();
    this.bindAuthForms();
    this.bindCalculators();
    this.bindInquiryForms();
    this.highlightCurrentPage();
  },

  // Highlight current page link
  highlightCurrentPage() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },

  // Mobile navigation
  bindNavigation() {
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', () => {
      const isVisible = navMenu.style.display === 'flex';
      navMenu.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '64px';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.backgroundColor = '#ffffff';
        navMenu.style.padding = '1.5rem';
        navMenu.style.borderBottom = '1px solid var(--gray-200)';
        navMenu.style.boxShadow = 'var(--shadow-overlay)';
      }
    });
  },

  // Toast Notification System
  showToast(message, type = 'info') {
    let outlet = document.querySelector('.toast-outlet');
    if (!outlet) {
      outlet = document.createElement('div');
      outlet.className = 'toast-outlet';
      document.body.appendChild(outlet);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = message;
    outlet.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 200);
    }, 3200);
  },

  // Modal Dialogs
  bindModals() {
    // Open triggers
    document.querySelectorAll('[data-modal-target]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = trigger.getAttribute('data-modal-target');
        const modal = document.getElementById(targetId);
        if (modal) {
          modal.classList.add('active');
          const firstInput = modal.querySelector('input:not([type="hidden"]), select, textarea');
          if (firstInput) firstInput.focus();
        }
      });
    });

    // Close buttons
    document.querySelectorAll('.modal-close-btn, [data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-backdrop');
        if (modal) modal.classList.remove('active');
      });
    });

    // Close on backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove('active');
        }
      });
    });

    // ESC key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.active').forEach(m => m.classList.remove('active'));
      }
    });
  },

  // Auth Forms Submission & Error Handling
  bindAuthForms() {
    // Auth Tab switching
    document.querySelectorAll('.auth-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        document.querySelectorAll('.auth-tab-btn').forEach(b => b.classList.toggle('active', b === btn));
        
        const loginForm = document.getElementById('auth-login-form');
        const signupForm = document.getElementById('auth-signup-form');
        const resetForm = document.getElementById('auth-reset-form');

        if (loginForm) loginForm.style.display = (tab === 'login') ? 'block' : 'none';
        if (signupForm) signupForm.style.display = (tab === 'signup') ? 'block' : 'none';
        if (resetForm) resetForm.style.display = (tab === 'reset') ? 'block' : 'none';

        this.clearAlerts();
      });
    });

    // Switch to reset
    document.querySelectorAll('.btn-show-reset').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const resetTabBtn = document.querySelector('[data-tab="reset"]');
        if (resetTabBtn) resetTabBtn.click();
        else {
          const loginForm = document.getElementById('auth-login-form');
          const resetForm = document.getElementById('auth-reset-form');
          if (loginForm) loginForm.style.display = 'none';
          if (resetForm) resetForm.style.display = 'block';
        }
      });
    });

    // Switch to login
    document.querySelectorAll('.btn-show-login').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const loginTab = document.querySelector('.auth-tab-btn[data-tab="login"]');
        if (loginTab) loginTab.click();
      });
    });

    // Login Form Submit
    document.querySelectorAll('#auth-login-form, .login-submit-form').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('[name="email"]');
        const passInput = form.querySelector('[name="password"]');
        const submitBtn = form.querySelector('button[type="submit"]');

        const email = emailInput ? emailInput.value : '';
        const pass = passInput ? passInput.value : '';

        try {
          this.setButtonLoading(submitBtn, true, 'Signing in...');
          this.clearAlerts();

          const user = await window.AuthService.signInWithEmail(email, pass);
          this.showAlert('Signed in successfully.', 'success');
          this.showToast(`Welcome back, ${user.displayName || user.email}!`);

          setTimeout(() => {
            const modal = form.closest('.modal-backdrop');
            if (modal) modal.classList.remove('active');
            if (window.location.pathname.includes('auth.html')) {
              window.location.href = 'index.html';
            }
          }, 600);
        } catch (err) {
          this.showAlert(err.message, 'error');
        } finally {
          this.setButtonLoading(submitBtn, false);
        }
      });
    });

    // Signup Form Submit
    document.querySelectorAll('#auth-signup-form, .signup-submit-form').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameInput = form.querySelector('[name="name"]');
        const emailInput = form.querySelector('[name="email"]');
        const passInput = form.querySelector('[name="password"]');
        const roleInput = form.querySelector('[name="role"]');
        const submitBtn = form.querySelector('button[type="submit"]');

        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const pass = passInput ? passInput.value : '';
        const role = roleInput ? roleInput.value : 'Candidate';

        try {
          this.setButtonLoading(submitBtn, true, 'Creating Account...');
          this.clearAlerts();

          const user = await window.AuthService.registerWithEmail(email, pass, name, role);
          this.showAlert('Account created successfully.', 'success');
          this.showToast(`Account created for ${user.displayName}!`);

          setTimeout(() => {
            const modal = form.closest('.modal-backdrop');
            if (modal) modal.classList.remove('active');
            if (window.location.pathname.includes('auth.html')) {
              window.location.href = 'index.html';
            }
          }, 600);
        } catch (err) {
          this.showAlert(err.message, 'error');
        } finally {
          this.setButtonLoading(submitBtn, false);
        }
      });
    });

    // Reset Form Submit
    document.querySelectorAll('#auth-reset-form, .reset-submit-form').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('[name="email"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        const email = emailInput ? emailInput.value.trim() : '';

        try {
          this.setButtonLoading(submitBtn, true, 'Sending link...');
          await window.AuthService.resetPassword(email);
          this.showAlert(`Password recovery instructions sent to ${email}`, 'success');
          this.showToast("Recovery link dispatched.");
        } catch (err) {
          this.showAlert(err.message, 'error');
        } finally {
          this.setButtonLoading(submitBtn, false);
        }
      });
    });
  },

  // Enterprise & Candidate Inquiry Forms
  bindInquiryForms() {
    document.querySelectorAll('.inquiry-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        this.setButtonLoading(submitBtn, true, 'Submitting...');

        setTimeout(() => {
          this.setButtonLoading(submitBtn, false);
          form.reset();
          const modal = form.closest('.modal-backdrop');
          if (modal) modal.classList.remove('active');
          this.showToast("Inquiry received. A senior talent architect will review your specifications.");
        }, 600);
      });
    });
  },

  // Interactive Calculators
  bindCalculators() {
    // 1. Hiring Capacity & Velocity Calculator (for Employers)
    const hiresSlider = document.getElementById('calc-hires-slider');
    const salarySlider = document.getElementById('calc-salary-slider');
    const hiresValue = document.getElementById('calc-hires-value');
    const salaryValue = document.getElementById('calc-salary-value');
    const resultCostSavings = document.getElementById('calc-savings-result');
    const resultHoursSaved = document.getElementById('calc-hours-result');

    if (hiresSlider && salarySlider && resultCostSavings) {
      const updateEmployerCalc = () => {
        const hires = parseInt(hiresSlider.value, 10);
        const salary = parseInt(salarySlider.value, 10);

        if (hiresValue) hiresValue.textContent = `${hires} roles`;
        if (salaryValue) salaryValue.textContent = `$${(salary / 1000).toFixed(0)}k avg`;

        // Direct agency savings + screening bottleneck elimination
        const totalSaved = hires * (salary * 0.16);
        const hoursSaved = hires * 42; // ~42 screening hours eliminated per technical role

        resultCostSavings.textContent = `$${Math.round(totalSaved).toLocaleString()}`;
        if (resultHoursSaved) resultHoursSaved.textContent = `${hoursSaved} hrs`;
      };

      hiresSlider.addEventListener('input', updateEmployerCalc);
      salarySlider.addEventListener('input', updateEmployerCalc);
      updateEmployerCalc();
    }

    // 2. Candidate Salary Benchmarking Calculator
    const expSlider = document.getElementById('cand-exp-slider');
    const expValue = document.getElementById('cand-exp-value');
    const candUplift = document.getElementById('cand-uplift-result');
    const candInterviews = document.getElementById('cand-interviews-result');

    if (expSlider && candUplift) {
      const updateCandCalc = () => {
        const years = parseInt(expSlider.value, 10);
        if (expValue) expValue.textContent = `${years} years`;

        const uplift = 16 + Math.min(years * 1.2, 16);
        const intros = Math.min(Math.floor(years * 0.7) + 3, 10);

        candUplift.textContent = `+${Math.round(uplift)}%`;
        if (candInterviews) candInterviews.textContent = `${intros} Direct Intros`;
      };

      expSlider.addEventListener('input', updateCandCalc);
      updateCandCalc();
    }
  },

  // Helpers
  showAlert(msg, type = 'error') {
    const alertBox = document.getElementById('form-alert-box');
    if (!alertBox) return;
    alertBox.className = `alert-box alert-${type} show`;
    alertBox.textContent = msg;
  },

  clearAlerts() {
    const alertBox = document.getElementById('form-alert-box');
    if (alertBox) {
      alertBox.className = 'alert-box';
      alertBox.textContent = '';
    }
  },

  setButtonLoading(btn, isLoading, loadingText = 'Processing...') {
    if (!btn) return;
    if (isLoading) {
      btn.dataset.originalText = btn.innerHTML;
      btn.innerHTML = loadingText;
      btn.disabled = true;
    } else {
      if (btn.dataset.originalText) {
        btn.innerHTML = btn.dataset.originalText;
      }
      btn.disabled = false;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.AuthService.init();
  AppUI.init();
});
