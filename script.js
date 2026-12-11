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

const musicButton = document.getElementById("musicButton");

let musicPlayer;
let musicPlaying = false;
let musicReady = false;

function onYouTubeIframeAPIReady() {
  musicPlayer = new YT.Player("musicPlayer", {
    width: "200",
    height: "200",
    videoId: "xMByGGAn7dA",
    playerVars: {
      playsinline: 1,
      controls: 0,
      loop: 1,
      playlist: "xMByGGAn7dA"
    },
    events: {
      onReady: () => {
        musicReady = true;
      }
    }
  });
}

const youtubeScript = document.createElement("script");
youtubeScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(youtubeScript);

musicButton.addEventListener("click", () => {
  if (!musicReady) return;

  if (musicPlaying) {
    musicPlayer.pauseVideo();
    musicButton.textContent = "♫ Reproducir música";
  } else {
    musicPlayer.playVideo();
    musicButton.textContent = "♫ Pausar música";
  }

  musicPlaying = !musicPlaying;
});
