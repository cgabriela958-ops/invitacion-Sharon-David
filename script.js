// Invitación de Sharon & David
const viewButton = document.getElementById("viewInvitation");
const invitationContent = document.getElementById("invitationContent");

// ===== Reproductor de YouTube (audio) =====
const musicPlayer = document.getElementById("musicPlayer");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const youtubeAudio = document.getElementById("youtubeAudio");

const YOUTUBE_VIDEO_ID = "xMByGGAn7dA"; // Un Pacto Con Dios - Rabito

let player = null;
let isPlaying = false;
let pendingPlay = false;
let apiLoading = false;

function updateButtonState(playing) {
  isPlaying = playing;
  if (playing) {
    musicIcon.textContent = "❚❚";
    musicToggle.setAttribute("aria-label", "Pausar canción");
    musicPlayer.classList.add("playing");
  } else {
    musicIcon.textContent = "♪";
    musicToggle.setAttribute("aria-label", "Reproducir canción");
    musicPlayer.classList.remove("playing");
  }
}

function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    createPlayer();
    return;
  }
  if (apiLoading) return;
  apiLoading = true;
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.body.appendChild(tag);
  window.onYouTubeIframeAPIReady = createPlayer;
}

function createPlayer() {
  if (player) return;
  player = new YT.Player("youtubeAudio", {
    height: "0",
    width: "0",
    videoId: YOUTUBE_VIDEO_ID,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      loop: 1,
      playlist: YOUTUBE_VIDEO_ID,
      modestbranding: 1,
      playsinline: 1,
      rel: 0
    },
    events: {
      onReady: () => {
        if (pendingPlay) {
          pendingPlay = false;
          player.playVideo();
        }
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          updateButtonState(true);
        } else if (
          event.data === YT.PlayerState.PAUSED ||
          event.data === YT.PlayerState.ENDED ||
          event.data === YT.PlayerState.UNSTARTED ||
          event.data === YT.PlayerState.CUED
        ) {
          updateButtonState(false);
        }
      }
    }
  });
}

function startMusic() {
  if (player && player.playVideo) {
    player.playVideo();
    // Feedback inmediato: mostramos ❚❚ aunque YouTube tarde un instante
    updateButtonState(true);
  } else {
    pendingPlay = true;
    loadYouTubeAPI();
    // Mostramos el estado "reproduciendo" en cuanto el usuario lo pidió
    updateButtonState(true);
  }
}

function pauseMusic() {
  if (player && player.pauseVideo) {
    player.pauseVideo();
  }
  updateButtonState(false);
}

// Botón flotante: alterna play/pausa
musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    startMusic();
  }
});

// Botón "Ver invitación": activa la música
viewButton.addEventListener("click", () => {
  invitationContent.classList.add("visible");
  invitationContent.scrollIntoView({ behavior: "smooth", block: "start" });
  startMusic();
});

// Precarga de la API (sin reproducir)
let apiLoaded = false;
function lazyLoadPlayer() {
  if (apiLoaded) return;
  apiLoaded = true;
  loadYouTubeAPI();
}
window.addEventListener("scroll", lazyLoadPlayer, { once: true, passive: true });
setTimeout(lazyLoadPlayer, 2000);

// Confirmación por WhatsApp
const weddingDate = "19 de diciembre de 2026";
const messageForSharon = `¡Hola Sharon! Quiero confirmar mi asistencia a su boda del ${weddingDate}. Mi nombre es:`;
const messageForDavid = `¡Hola David! Quiero confirmar mi asistencia a su boda del ${weddingDate}. Mi nombre es:`;

document.getElementById("sharonButton").href =
  `https://wa.me/573046135486?text=${encodeURIComponent(messageForSharon)}`;
document.getElementById("davidButton").href =
  `https://wa.me/573007282938?text=${encodeURIComponent(messageForDavid)}`;
