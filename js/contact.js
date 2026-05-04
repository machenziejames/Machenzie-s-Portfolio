/* ============================================================
   contact.js — JavaScript for contact.html (Contact Page)
   Machenzie James S. Selim | Portfolio
   Uses FormSubmit.co to deliver messages to Gmail.
   ============================================================ */

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {boolean}
 */
function validateEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
}

/**
 * Shows or hides an error message for a form field.
 * @param {string} inputId  - ID of the input element
 * @param {string} errId    - ID of the error message element
 * @param {boolean} show    - true = show error, false = hide error
 * @returns {boolean} true if valid (no error)
 */
function setError(inputId, errId, show) {
  var input = document.getElementById(inputId);
  var err   = document.getElementById(errId);
  if (show) {
    input.classList.add('error');
    err.classList.add('show');
  } else {
    input.classList.remove('error');
    err.classList.remove('show');
  }
  return !show;
}

/**
 * Validates all fields. If valid, updates the hidden subject
 * field and submits the form to FormSubmit.co, which delivers
 * the message directly to machenzie.james@gmail.com.
 */
function handleSubmit() {
  var email   = document.getElementById('contactEmail').value;
  var subject = document.getElementById('contactSubject').value.trim();
  var message = document.getElementById('contactMessage').value.trim();

  var emailValid   = setError('contactEmail',   'emailErr',   !validateEmail(email));
  var subjectValid = setError('contactSubject', 'subjectErr', subject.length === 0);
  var messageValid = setError('contactMessage', 'messageErr', message.length < 10);

  if (!emailValid || !subjectValid || !messageValid) return;

  // Sync subject into the hidden FormSubmit subject field
  document.getElementById('hiddenSubject').value = subject;

  // Submit the form — FormSubmit sends it to Gmail
  document.getElementById('contactFormInner').submit();
}

/**
 * Clears all form fields and removes error states.
 */
function clearForm() {
  ['contactEmail', 'contactSubject', 'contactMessage'].forEach(function(id) {
    var el = document.getElementById(id);
    el.value = '';
    el.classList.remove('error');
  });
  ['emailErr', 'subjectErr', 'messageErr'].forEach(function(id) {
    document.getElementById(id).classList.remove('show');
  });
}

/**
 * Resets the form back to its initial state.
 */
function resetForm() {
  clearForm();
  document.getElementById('contactFormInner').style.display = 'block';
  document.getElementById('formSuccess').classList.remove('show');
  // Remove ?sent=true from URL without reloading
  window.history.replaceState({}, document.title, window.location.pathname);
}

/* ── AUTO-SHOW SUCCESS if returning from FormSubmit ── */
window.addEventListener('DOMContentLoaded', function() {
  if (window.location.search.indexOf('sent=true') !== -1) {
    document.getElementById('contactFormInner').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  }
});

/* ── LIVE (REAL-TIME) VALIDATION ── */
document.getElementById('contactEmail').addEventListener('input', function() {
  setError('contactEmail', 'emailErr', !validateEmail(this.value));
});
document.getElementById('contactSubject').addEventListener('input', function() {
  setError('contactSubject', 'subjectErr', this.value.trim().length === 0);
});
document.getElementById('contactMessage').addEventListener('input', function() {
  setError('contactMessage', 'messageErr', this.value.trim().length < 10);
});
