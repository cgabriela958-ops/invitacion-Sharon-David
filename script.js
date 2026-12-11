// Invitación de Sharon & David
const viewButton = document.getElementById("viewInvitation");
const invitationContent = document.getElementById("invitationContent");

// ===== Reproductor de YouTube (audio) =====
const musicPlayer = document.getElementById("musicPlayer");
const musicIcon = document.getElementById("musicIcon");
const youtubeAudio = document.getElementById("youtubeAudio");

const YOUTUBE_VIDEO_ID = "xMByGGAn7dA"; // Un Pacto Con Dios - Rabito

let player = null;
let isPlaying = false;
let pendingPlay = false;
let apiLoading = false;
let apiReady = false;

// Actualiza el ícono y el estado visual del botón
function updateButtonState(playing) {
  isPlaying = playing;
  if (playing) {
    musicIcon.textContent = "❚❚";
    musicPlayer.setAttribute("aria-label", "Pausar canción");
    musicPlayer.classList.add("playing");
  } else {
    musicIcon.textContent = "♪";
    musicPlayer.setAttribute("aria-label", "Reproducir canción");
    musicPlayer.classList.remove("playing");
  }
}

// Carga la API de YouTube IFrame
function loadYouTubeAPI() {
  if (apiReady && window.YT && window.YT.Player) {
    createPlayer();
    return;
  }
  if (apiLoading) return;
  apiLoading = true;
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.body.appendChild(tag);
  window.onYouTubeIframeAPIReady = () => {
    apiReady = true;
    createPlayer();
  };
}

// Crea el reproductor oculto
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

// Reproduce (o deja pendiente si el player aún no está listo)
function playMusic() {
  updateButtonState(true); // feedback inmediato en el ícono
  if (player && player.playVideo) {
    player.playVideo();
  } else {
    pendingPlay = true;
    loadYouTubeAPI();
  }
}

// Pausa
function pauseMusic() {
  if (player && player.pauseVideo) {
    player.pauseVideo();
  }
  updateButtonState(false);
}

// Clic en el botón flotante → alterna play/pausa
musicPlayer.addEventListener("click", () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

// Clic en "Ver invitación" → scroll + arranca música
viewButton.addEventListener("click", () => {
  invitationContent.classList.add("visible");
  invitationContent.scrollIntoView({ behavior: "smooth", block: "start" });
  playMusic();
});

// Precarga de la API (sin reproducir) al hacer scroll o a los 2 s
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
