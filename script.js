// Invitación de Sharon & David
const viewButton = document.getElementById("viewInvitation");
const invitationContent = document.getElementById("invitationContent");

viewButton.addEventListener("click", () => {
  invitationContent.classList.add("visible");
  invitationContent.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Los números están en formato internacional de WhatsApp: 57 + número colombiano.
const weddingDate = "19 de diciembre de 2026";
const messageForSharon = `¡Hola Sharon! Quiero confirmar mi asistencia a su boda del ${weddingDate}. Mi nombre es:`;
const messageForDavid = `¡Hola David! Quiero confirmar mi asistencia a su boda del ${weddingDate}. Mi nombre es:`;

document.getElementById("sharonButton").href =
  `https://wa.me/573046135486?text=${encodeURIComponent(messageForSharon)}`;
document.getElementById("davidButton").href =
  `https://wa.me/573007282938?text=${encodeURIComponent(messageForDavid)}`;
