const form = document.getElementById("contactForm");
const errorMessage = document.getElementById("err");
const successMessage = document.getElementById("note");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    errorMessage.textContent = "";
    successMessage.textContent = "";
    successMessage.hidden = true;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const response = await fetch("https://formspree.io/f/xdezdlwj", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Message could not be sent.");
      }

      successMessage.textContent =
        "Thank you! Your message has been sent successfully.";

      successMessage.hidden = false;
      form.reset();
    } catch (error) {
      errorMessage.textContent =
        "Sorry, your message could not be sent. Please try again.";

      console.error("Contact form error:", error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send message";
    }
  });
}
