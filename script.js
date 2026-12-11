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
let pendingPlay = false; // true si el usuario pidió música antes de que el player esté listo

// Cargamos la API de YouTube IFrame
function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    createPlayer();
    return;
  }
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.body.appendChild(tag);
  window.onYouTubeIframeAPIReady = createPlayer;
}

function createPlayer() {
  if (player) return; // ya existe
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
        musicPlayer.classList.add("ready");
        // Si el usuario ya había pedido música mientras cargaba, la reproducimos ahora
        if (pendingPlay) {
          pendingPlay = false;
          player.playVideo();
        }
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          isPlaying = true;
          musicIcon.textContent = "❚❚";
          musicToggle.setAttribute("aria-label", "Pausar canción");
          musicPlayer.classList.add("playing");
        } else {
          isPlaying = false;
          musicIcon.textContent = "♪";
          musicToggle.setAttribute("aria-label", "Reproducir canción");
          musicPlayer.classList.remove("playing");
        }
      }
    }
  });
}

// Función para iniciar la música (la usan tanto el botón de música como "Ver invitación")
function startMusic() {
  if (player && player.playVideo) {
    player.playVideo();
  } else {
    // Aún no está listo el player: lo cargamos y dejamos pendiente la reproducción
    pendingPlay = true;
    loadYouTubeAPI();
  }
}

// Botón flotante de música (play/pausa)
musicToggle.addEventListener("click", () => {
  if (!player) {
    startMusic();
    return;
  }
  if (isPlaying) {
    player.pauseVideo();
  } else {
    player.playVideo();
  }
});

// ===== Botón "Ver invitación" =====
viewButton.addEventListener("click", () => {
  invitationContent.classList.add("visible");
  invitationContent.scrollIntoView({ behavior: "smooth", block: "start" });
  // 👇 Activamos la música automáticamente al entrar
  startMusic();
});

// Precargamos la API al hacer scroll o a los 3 segundos (sin reproducir)
let apiLoaded = false;
function lazyLoadPlayer() {
  if (apiLoaded) return;
  apiLoaded = true;
  loadYouTubeAPI();
}
window.addEventListener("scroll", lazyLoadPlayer, { once: true, passive: true });
setTimeout(lazyLoadPlayer, 3000);

// Los números están en formato internacional de WhatsApp: 57 + número colombiano.
const weddingDate = "19 de diciembre de 2026";
const messageForSharon = `¡Hola Sharon! Quiero confirmar mi asistencia a su boda del ${weddingDate}. Mi nombre es:`;
const messageForDavid = `¡Hola David! Quiero confirmar mi asistencia a su boda del ${weddingDate}. Mi nombre es:`;

document.getElementById("sharonButton").href =
  `https://wa.me/573046135486?text=${encodeURIComponent(messageForSharon)}`;
document.getElementById("davidButton").href =
  `https://wa.me/573007282938?text=${encodeURIComponent(messageForDavid)}`;
