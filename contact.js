
const form = document.getElementById("contactForm");
const errorMessage = document.getElementById("err");
const successMessage = document.getElementById("note");

const recipient = "gassimukarbobullie@gmail.com";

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
        const response = await fetch(
            `https://formsubmit.co/ajax/${recipient}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    _subject: `HARBOR Contact: ${subject}`,
                    _template: "table",
                    _captcha: "true"
                })
            }
        );

        const result = await response.json();

        if (!response.ok || result.success !== "true") {
            throw new Error("Message could not be sent.");
        }

        successMessage.textContent =
            "Thank you! Your message has been sent successfully.";

        successMessage.hidden = false;
        form.reset();

    } catch (error) {
        errorMessage.textContent =
            "Sorry, your message could not be sent. Please try again.";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send message";
    }
});
