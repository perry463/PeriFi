
document.addEventListener("DOMContentLoaded", () => {

  // Handle authentication forms
  const authForms = document.querySelectorAll(
    'form[action="/login"], form[action="/register"], form[action="/verify-email"], form[action="/resend-verification"]'
  );

  authForms.forEach((form) => {
    form.addEventListener("submit", () => {
      const submitButton = form.querySelector('button[type="submit"]');

      if (!submitButton) return;

      // Prevent duplicate submissions
      if (form.dataset.submitting === "true") return;

      form.dataset.submitting = "true";

      // Save the original button content
      submitButton.dataset.originalContent = submitButton.innerHTML;

      submitButton.disabled = true;
      submitButton.classList.add("is-loading");

      submitButton.innerHTML = `
        <span class="button-spinner"></span>
        <span>Please wait...</span>
      `;
    });
  });


  // Handle the six-digit verification input
  const verificationInput = document.querySelector("#code");

  if (verificationInput) {
    verificationInput.addEventListener("input", () => {
      verificationInput.value = verificationInput.value
        .replace(/\D/g, "")
        .slice(0, 6);
    });
  }


  // Handle the verification resend countdown
  const resendButton = document.querySelector("#resendButton");
  const resendText = document.querySelector("#resendText");

  if (resendButton && resendText) {
    let secondsRemaining = Number(resendButton.dataset.cooldown);

    if (secondsRemaining > 0) {
      resendButton.disabled = true;

      const countdown = setInterval(() => {
        secondsRemaining--;

        if (secondsRemaining > 0) {
          resendText.textContent = `Resend code in ${secondsRemaining}s`;
        } else {
          clearInterval(countdown);

          resendButton.disabled = false;
          resendText.textContent = "Resend verification code";
        }
      }, 1000);
    }
  }

});
