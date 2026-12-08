// This form opens WhatsApp with the visitor's message.
// No backend or paid form service is required.
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const topic = String(data.get("topic") || "General enquiry").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !message) {
      alert("Please enter your name and message.");
      return;
    }

    const body = [
      "Hello TEKUAN VERSE STUDIO!",
      "",
      `Name: ${name}`,
      `Email: ${email || "Not provided"}`,
      `Topic: ${topic}`,
      "",
      message
    ].join("\\n");

    const whatsappNumber = "263771912883";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
