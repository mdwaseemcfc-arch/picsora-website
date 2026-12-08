// Picsora website settings
// Replace the sample number below with your WhatsApp number, including country code.
// Bangladesh example format: 8801XXXXXXXXX (do not include +, spaces, or dashes).
const WHATSAPP_NUMBER = "8801XXXXXXXXX";

const message = "Hello Picsora! I'm interested in the 2027 personalized desk calendar.";
const whatsappLink = document.getElementById("whatsapp-link");

if (WHATSAPP_NUMBER !== "8801XXXXXXXXX") {
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
} else {
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js before publishing the website.");
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
