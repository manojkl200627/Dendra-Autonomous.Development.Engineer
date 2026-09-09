/**
 * Validates password strength (minimum 8 characters, at least one letter and one number).
 *
 * @param {string} [password=''] - The password string to validate.
 * @returns {boolean} True if the password meets the requirements.
 */
function validatePassword(password = '') {
  if (typeof password !== 'string' || password.length < 8) {
    return false;
  }

  return /[a-zA-Z]/.test(password) && /\d/.test(password);
}