const FM_LOGGED_IN_KEY = 'foodmitra_admin_loggedIn';
const FM_EMAIL_KEY = 'foodmitra_admin_email';

export function isLoggedIn() {
  try {
    return localStorage.getItem(FM_LOGGED_IN_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setLoggedIn(email, rememberMe) {
  try {
    localStorage.setItem(FM_LOGGED_IN_KEY, 'true');
    if (rememberMe) {
      localStorage.setItem(FM_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(FM_EMAIL_KEY);
    }
  } catch {
    /* storage unavailable (private mode, sandboxed preview, etc.) */
  }
}

export function getRememberedEmail() {
  try {
    return localStorage.getItem(FM_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(FM_LOGGED_IN_KEY);
  } catch {
    /* ignore */
  }
}
