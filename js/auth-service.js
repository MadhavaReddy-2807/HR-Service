/**
 * AuthService - Firebase Email Authentication and State Manager
 * Production-ready modular authentication service with compliant error mapping
 */

const AuthService = {
  SESSION_STORAGE_KEY: 'zariya_auth_user',
  MOCK_DB_KEY: 'zariya_mock_users_db',

  init() {
    this.bindEvents();
    this.listenToAuthState();
  },

  getFirebaseInstance() {
    if (window.NexusAuth && window.NexusAuth.auth && !window.NexusAuth.isDemoMode) {
      return window.NexusAuth.auth;
    }
    return null;
  },

  getMockUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.MOCK_DB_KEY)) || [
        { email: 'talent@nexushr.com', password: 'Password123!', name: 'Alexander Chen', role: 'Candidate' },
        { email: 'recruiter@enterprise.com', password: 'Password123!', name: 'Sarah Vance', role: 'Employer' }
      ];
    } catch {
      return [];
    }
  },

  saveMockUsers(users) {
    try {
      localStorage.setItem(this.MOCK_DB_KEY, JSON.stringify(users));
    } catch (e) {
      console.warn("Storage save failed:", e);
    }
  },

  getCurrentUser() {
    const fb = this.getFirebaseInstance();
    if (fb && fb.currentUser) {
      return {
        email: fb.currentUser.email,
        displayName: fb.currentUser.displayName || fb.currentUser.email.split('@')[0],
        role: 'Verified Member'
      };
    }
    try {
      return JSON.parse(localStorage.getItem(this.SESSION_STORAGE_KEY));
    } catch {
      return null;
    }
  },

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  },

  async signInWithEmail(email, password) {
    email = email.trim();
    if (!email) throw new Error("Please enter your email address.");
    if (!this.validateEmail(email)) throw new Error("Please enter a valid email format.");
    if (!password) throw new Error("Please enter your password.");

    const fb = this.getFirebaseInstance();
    if (fb) {
      try {
        const cred = await fb.signInWithEmailAndPassword(email, password);
        const user = {
          email: cred.user.email,
          displayName: cred.user.displayName || email.split('@')[0],
          role: 'Member'
        };
        this.updateUI(user);
        return user;
      } catch (err) {
        throw new Error(this.mapFirebaseError(err));
      }
    } else {
      // Demo / Offline fallback
      await new Promise(r => setTimeout(r, 350));
      const users = this.getMockUsers();
      const match = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (match) {
        if (match.password === password) {
          const userObj = {
            email: match.email,
            displayName: match.name || email.split('@')[0],
            role: match.role || 'Member'
          };
          localStorage.setItem(this.SESSION_STORAGE_KEY, JSON.stringify(userObj));
          this.updateUI(userObj);
          return userObj;
        } else {
          throw new Error("Invalid password credentials. Please try again.");
        }
      } else {
        // Auto-provision demo session
        const newUser = {
          email,
          displayName: email.split('@')[0],
          role: 'Professional'
        };
        users.push({ ...newUser, password });
        this.saveMockUsers(users);
        localStorage.setItem(this.SESSION_STORAGE_KEY, JSON.stringify(newUser));
        this.updateUI(newUser);
        return newUser;
      }
    }
  },

  async registerWithEmail(email, password, displayName, role = 'Candidate') {
    email = email.trim();
    if (!email) throw new Error("Email is required.");
    if (!this.validateEmail(email)) throw new Error("Please enter a valid email address.");
    if (!password || password.length < 6) throw new Error("Password must be at least 6 characters.");

    const fb = this.getFirebaseInstance();
    if (fb) {
      try {
        const cred = await fb.createUserWithEmailAndPassword(email, password);
        if (displayName && cred.user.updateProfile) {
          await cred.user.updateProfile({ displayName: displayName });
        }
        const user = {
          email: cred.user.email,
          displayName: displayName || email.split('@')[0],
          role: role
        };
        this.updateUI(user);
        return user;
      } catch (err) {
        throw new Error(this.mapFirebaseError(err));
      }
    } else {
      await new Promise(r => setTimeout(r, 400));
      const users = this.getMockUsers();
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error("An account with this email is already registered.");
      }

      const userObj = {
        email,
        displayName: displayName || email.split('@')[0],
        role: role
      };
      users.push({ ...userObj, password });
      this.saveMockUsers(users);
      localStorage.setItem(this.SESSION_STORAGE_KEY, JSON.stringify(userObj));
      this.updateUI(userObj);
      return userObj;
    }
  },

  async resetPassword(email) {
    email = email.trim();
    if (!email || !this.validateEmail(email)) throw new Error("Please enter a valid registered email address.");

    const fb = this.getFirebaseInstance();
    if (fb) {
      try {
        await fb.sendPasswordResetEmail(email);
        return true;
      } catch (err) {
        throw new Error(this.mapFirebaseError(err));
      }
    } else {
      await new Promise(r => setTimeout(r, 300));
      return true;
    }
  },

  async signOut() {
    const fb = this.getFirebaseInstance();
    if (fb) {
      await fb.signOut();
    }
    localStorage.removeItem(this.SESSION_STORAGE_KEY);
    this.updateUI(null);
  },

  mapFirebaseError(err) {
    switch (err.code) {
      case 'auth/user-not-found': return "No user record found for this email.";
      case 'auth/wrong-password': return "Incorrect password. Please verify and try again.";
      case 'auth/invalid-email': return "The email address is improperly formatted.";
      case 'auth/email-already-in-use': return "This email is already registered to another account.";
      case 'auth/weak-password': return "Password is too weak. Please use at least 6 characters.";
      case 'auth/user-disabled': return "This account has been disabled. Contact support.";
      default: return err.message || "An authentication error occurred.";
    }
  },

  listenToAuthState() {
    const fb = this.getFirebaseInstance();
    if (fb) {
      fb.onAuthStateChanged(user => {
        if (user) {
          this.updateUI({
            email: user.email,
            displayName: user.displayName || user.email.split('@')[0],
            role: 'Verified Member'
          });
        } else {
          this.updateUI(null);
        }
      });
    } else {
      this.updateUI(this.getCurrentUser());
    }
  },

  updateUI(user) {
    const guestActions = document.querySelectorAll('.nav-auth-btn');
    const userMenus = document.querySelectorAll('.user-menu-container');
    const nameDisplays = document.querySelectorAll('.user-name-display');
    const emailDisplays = document.querySelectorAll('.user-popover-email');
    const avatarDisplays = document.querySelectorAll('.user-avatar-circle');

    if (user) {
      guestActions.forEach(el => el.style.display = 'none');
      userMenus.forEach(el => el.style.display = 'block');

      const name = user.displayName || user.email.split('@')[0];
      nameDisplays.forEach(el => el.textContent = name);
      emailDisplays.forEach(el => el.textContent = user.email);
      avatarDisplays.forEach(el => el.textContent = name.charAt(0).toUpperCase());

      // In auth.html
      const authLoggedView = document.getElementById('auth-dashboard-view');
      const authFormView = document.getElementById('auth-form-card');
      if (authLoggedView && authFormView) {
        authLoggedView.style.display = 'block';
        authFormView.style.display = 'none';
      }
    } else {
      guestActions.forEach(el => el.style.display = 'inline-flex');
      userMenus.forEach(el => el.style.display = 'none');

      const authLoggedView = document.getElementById('auth-dashboard-view');
      const authFormView = document.getElementById('auth-form-card');
      if (authLoggedView && authFormView) {
        authLoggedView.style.display = 'none';
        authFormView.style.display = 'block';
      }
    }
  },

  bindEvents() {
    // User popover toggles
    document.querySelectorAll('.user-badge').forEach(badge => {
      badge.addEventListener('click', (e) => {
        e.stopPropagation();
        const popover = badge.parentElement.querySelector('.user-popover');
        if (popover) popover.classList.toggle('active');
      });
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.user-popover').forEach(p => p.classList.remove('active'));
    });

    // Global sign out
    document.querySelectorAll('.btn-logout-action').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        await this.signOut();
        AppUI.showToast("Signed out successfully.");
      });
    });
  }
};

window.AuthService = AuthService;
