const form = document.getElementById("contactForm");
const errorMessage = document.getElementById("err");
const successMessage = document.getElementById("note");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorMessage.textContent = "";
    successMessage.hidden = true;

    const name = document.getElementById("n").value.trim();
    const email = document.getElementById("e").value.trim();
    const subject = document.getElementById("s").value.trim();
    const message = document.getElementById("m").value.trim();

    if (!name || !email || !subject || !message) {
      errorMessage.textContent = "Please complete all fields.";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errorMessage.textContent = "Please enter a valid email address.";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const formData = new FormData(form);
      formData.append("_subject", `HARBOR Contact: ${subject}`);

      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        successMessage.textContent = "Thank you! Your message has been sent successfully.";
        successMessage.hidden = false;
        form.reset();
      } else {
        const data = await response.json().catch(() => ({}));
        errorMessage.textContent =
          data.errors && data.errors.length
            ? data.errors.map((e) => e.message).join(", ")
            : "Sorry, your message could not be sent. Please try again.";
      }
    } catch (error) {
      errorMessage.textContent = "Network error. Please check your connection and try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send message";
    }
  });
}