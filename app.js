/**
 * OTD Music — Motor de Lógica y Reproducción Ultra-Premium
 * Desarrollado por Antigravity para Ortiz Tech Dispatch
 */

// Base de datos local de canciones (Incluye audios reales, videos de YouTube y letras sincronizadas LRC)
const SONGS_DATABASE = [
    {
        id: "lofi-focus",
        title: "Lofi Focus & Code",
        artist: "OTD Beats",
        album: "Programando en la Madrugada",
        cover: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=400&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Audio de prueba estable
        youtubeId: "jfKfPfyJRdk", // Lofi Girl video para Modo Video
        duration: "6:12",
        lyrics: [
            { time: 0, text: "⚡ [Inicio de Sesión — Preparando el entorno de desarrollo] ⚡" },
            { time: 4, text: "🎶 (Sintetizadores suaves abren la sesión de código) 🎶" },
            { time: 9, text: "Bienvenido a OTD Music, Víctor." },
            { time: 14, text: "Un espacio diseñado para creadores y programadores." },
            { time: 19, text: "Siente el flujo constante del teclado y el beat..." },
            { time: 24, text: "Donde la lógica se encuentra con la armonía." },
            { time: 29, text: "🎶 (La percusión lofi entra de manera sincronizada y relajada) 🎶" },
            { time: 35, text: "Mandamiento número 1: Busca soluciones, no hables." },
            { time: 40, text: "Mandamiento número 3: No seas básico, sé un experto." },
            { time: 45, text: "Y nuestro nuevo Mandamiento número 5 de precisión visual." },
            { time: 51, text: "Inspecciona con F12, domina cada padding, domina cada margen." },
            { time: 56, text: "🎶 (Solo de trompeta con eco sutil flotando en el fondo) 🎶" },
            { time: 64, text: "Tu código es arte, y esta música es tu lienzo." },
            { time: 70, text: "Respira profundo, enfócate, el bug va a caer." },
            { time: 76, text: "⚡ [Compilando... Depuración exitosa en el primer intento] ⚡" },
            { time: 82, text: "Disfruta de este espacio de paz digital." }
        ]
    },
    {
        id: "adoracion-acustica",
        title: "Tu Fidelidad (Acústico)",
        artist: "Casa Viva Worship",
        album: "Sesiones de Adoración Dominical",
        cover: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=400&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        youtubeId: "0CqWv619CNo", // Un video de adoración instrumental de piano de fondo
        duration: "7:05",
        lyrics: [
            { time: 0, text: "✨ [Introducción de Piano y Cuerdas — Sesión de Casa Viva] ✨" },
            { time: 8, text: "Tu fidelidad es grande..." },
            { time: 15, text: "Tu fidelidad, incomparable es." },
            { time: 22, text: "Nadie como Tú, bendito Dios," },
            { time: 29, text: "Grande es Tu fidelidad." },
            { time: 37, text: "🎶 (Las voces de adoración llenan el auditorio dominical) 🎶" },
            { time: 44, text: "En los momentos de tormenta o de sol," },
            { time: 50, text: "Tu mano firme siempre me guiará." },
            { time: 57, text: "No hay sombra de duda en Tu corazón," },
            { time: 64, text: "Tú reinarás por la eternidad." },
            { time: 71, text: "✨ [Solo de violonchelo — Conexión e intimidad en el altar] ✨" },
            { time: 80, text: "Tu fidelidad es grande..." },
            { time: 87, text: "Incomparable es, oh Señor." }
        ]
    },
    {
        id: "creative-drive",
        title: "Creative Drive",
        artist: "Agencia OTD",
        album: "Sinfonías de Marketing Digital",
        cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        youtubeId: "W6bK0n8G8n0", // Video energético abstracto
        duration: "5:44",
        lyrics: [
            { time: 0, text: "🚀 [Despegue de Campaña — Dirección de Estrategia OTD] 🚀" },
            { time: 5, text: "🎶 (Bajo eléctrico y sintetizador groove marcan el ritmo) 🎶" },
            { time: 10, text: "Visualiza el objetivo del cliente, traza la ruta." },
            { time: 15, text: "Cada píxel cuenta, cada formulario es un lead." },
            { time: 20, text: "Vende valor real, protege las márgenes financieras." },
            { time: 25, text: "La automatización con n8n corre en segundo plano..." },
            { time: 30, text: "Y la inteligencia artificial eleva los resultados." },
            { time: 35, text: "🎶 (Crescendo electrónico vibrante de alta conversión) 🎶" },
            { time: 41, text: "De Latam para el mundo, con sello de calidad." },
            { time: 46, text: "Sincroniza, escala, domina el embudo digital." },
            { time: 52, text: "🚀 [La landing está en línea — Despliegue en Vercel exitoso] 🚀" }
        ]
    }
];

// Estado de la Aplicación (App State)
const state = {
    playlist: [...SONGS_DATABASE],
    currentSongIndex: 0,
    isPlaying: false,
    currentMode: "music", // "music", "video", "karaoke"
    currentView: "home",  // "home", "search", "playlist"
    isMuted: false,
    volume: 0.8,
    isShuffle: false,
    isRepeat: false,
    likedSongs: JSON.parse(localStorage.getItem("likedSongs")) || [],
    customPlaylists: JSON.parse(localStorage.getItem("customPlaylists")) || []
};

// Objeto de audio HTML5 Nativo
let audioEngine = new Audio();
let ytPlayer = null; // Instancia de YouTube Player
let isYTApiLoaded = false;
let updateInterval = null;

// ==========================================================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    initDOM();
    initEventListeners();
    loadYTApi();
    updateWelcomeMessage();
    renderHomeGrids();
    loadSong(state.currentSongIndex, false);
    initVisualizer();
});

// Referencias del DOM
let dom = {};
function initDOM() {
    dom = {
        cinematicBg: document.getElementById("cinematicBg"),
        welcomeText: document.getElementById("welcomeText"),
        quickGrid: document.getElementById("quickGrid"),
        recommendedGrid: document.getElementById("recommendedGrid"),
        
        // Menú lateral
        menuHome: document.getElementById("menuHome"),
        menuSearch: document.getElementById("menuSearch"),
        menuLibrary: document.getElementById("menuLibrary"),
        
        // Paneles de vistas
        viewHome: document.getElementById("viewHome"),
        viewSearchResults: document.getElementById("viewSearchResults"),
        viewPlaylistDetails: document.getElementById("viewPlaylistDetails"),
        contentPanel: document.getElementById("contentPanel"),
        
        // Buscador
        searchInput: document.getElementById("searchInput"),
        searchResultsList: document.getElementById("searchResultsList"),
        
        // Detalle de Playlists
        playlistDetailsTitle: document.getElementById("playlistDetailsTitle"),
        playlistDetailsDesc: document.getElementById("playlistDetailsDesc"),
        playlistDetailsCover: document.getElementById("playlistDetailsCover"),
        playlistTracksList: document.getElementById("playlistTracksList"),
        btnPlayPlaylist: document.getElementById("btnPlayPlaylist"),
        btnCreatePlaylist: document.getElementById("btnCreatePlaylist"),
        playlistList: document.getElementById("playlistList"),
        
        // Selector de Modos
        btnModeMusic: document.getElementById("btnModeMusic"),
        btnModeVideo: document.getElementById("btnModeVideo"),
        btnModeKaraoke: document.getElementById("btnModeKaraoke"),
        panelModeMusic: document.getElementById("panelModeMusic"),
        panelModeVideo: document.getElementById("panelModeVideo"),
        panelModeKaraoke: document.getElementById("panelModeKaraoke"),
        
        // Escenario de Modos
        vinylDisc: document.getElementById("vinylDisc"),
        musicStageCover: document.getElementById("musicStageCover"),
        lyricsScrollContainer: document.getElementById("lyricsScrollContainer"),
        lyricsWrapper: document.getElementById("lyricsWrapper"),
        audioVisualizerCanvas: document.getElementById("audioVisualizerCanvas"),
        
        // Controles de Reproducción Inferior
        playerCover: document.getElementById("playerCover"),
        playerTitle: document.getElementById("playerTitle"),
        playerArtist: document.getElementById("playerArtist"),
        btnPlayerLike: document.getElementById("btnPlayerLike"),
        
        btnShuffle: document.getElementById("btnShuffle"),
        btnPrev: document.getElementById("btnPrev"),
        btnPlayPause: document.getElementById("btnPlayPause"),
        btnNext: document.getElementById("btnNext"),
        btnRepeat: document.getElementById("btnRepeat"),
        
        currentTimeText: document.getElementById("currentTimeText"),
        totalDurationText: document.getElementById("totalDurationText"),
        progressBarTrack: document.getElementById("progressBarTrack"),
        progressBarFill: document.getElementById("progressBarFill"),
        progressHandle: document.getElementById("progressHandle"),
        
        // Utilidades volumen
        btnMute: document.getElementById("btnMute"),
        volumeSliderTrack: document.getElementById("volumeSliderTrack"),
        volumeSliderFill: document.getElementById("volumeSliderFill"),
        volumeHandle: document.getElementById("volumeHandle")
    };
    
    // Activa los íconos de Lucide inicialmente
    lucide.createIcons();
}

// Carga la API de reproducción de iframe de YouTube de manera diferida
function loadYTApi() {
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// YouTube API Callback obligatorio en ámbito global
window.onYouTubeIframeAPIReady = function() {
    isYTApiLoaded = true;
    initYouTubePlayer();
};

function initYouTubePlayer() {
    ytPlayer = new YT.Player('youtubeVideoPlayer', {
        height: '100%',
        width: '100%',
        videoId: SONGS_DATABASE[0].youtubeId,
        playerVars: {
            'playsinline': 1,
            'controls': 0, // Esconde controles nativos
            'disablekb': 1,
            'rel': 0,
            'modestbranding': 1,
            'showinfo': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    // Sincroniza volumen inicial de YT con el volumen del slider
    ytPlayer.setVolume(state.volume * 100);
}

function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.ENDED) {
        handleTrackEnded();
    }
}

// ==========================================================================
// MANEJADORES DE VISTAS Y NAVEGACIÓN
// ==========================================================================
function switchView(viewName, playlistContextId = null) {
    state.currentView = viewName;
    
    // Quita clase activa de todas las secciones
    dom.viewHome.classList.remove("active-view");
    dom.viewSearchResults.classList.remove("active-view");
    dom.viewPlaylistDetails.classList.remove("active-view");
    
    // Esconde paneles de modos visuales de música a menos que estemos en Home o Playlist details
    if (viewName === "search") {
        dom.viewSearchResults.classList.add("active-view");
        dom.panelModeMusic.classList.add("hidden");
        dom.panelModeVideo.classList.add("hidden");
        dom.panelModeKaraoke.classList.add("hidden");
    } else {
        // En Home o Playlist, mostramos el modo activo actual
        updateActiveModePanel();
        
        if (viewName === "home") {
            dom.viewHome.classList.add("active-view");
        } else if (viewName === "playlist") {
            dom.viewPlaylistDetails.classList.add("active-view");
            renderPlaylistDetails(playlistContextId);
        }
    }
    
    // Actualiza menú seleccionado lateral
    dom.menuHome.classList.remove("active");
    dom.menuSearch.classList.remove("active");
    dom.menuLibrary.classList.remove("active");
    
    if (viewName === "home") dom.menuHome.classList.add("active");
    if (viewName === "search") dom.menuSearch.classList.add("active");
    if (viewName === "playlist") dom.menuLibrary.classList.add("active");
}

function updateWelcomeMessage() {
    const hours = new Date().getHours();
    let greet = "Buenas noches";
    if (hours >= 6 && hours < 12) greet = "Buenos días";
    else if (hours >= 12 && hours < 18) greet = "Buenas tardes";
    dom.welcomeText.textContent = `${greet}, Víctor`;
}

// ==========================================================================
// RENDERIZADO DE GRIDS (INICIO / CARDS)
// ==========================================================================
function renderHomeGrids() {
    dom.quickGrid.innerHTML = "";
    dom.recommendedGrid.innerHTML = "";
    
    // Tarjetas rápidas (Lado izquierdo arriba)
    SONGS_DATABASE.forEach((song, idx) => {
        const qCard = document.createElement("div");
        qCard.className = "quick-card";
        qCard.innerHTML = `
            <img src="${song.cover}" alt="${song.title}" class="quick-card-img">
            <span class="quick-card-title">${song.title}</span>
            <button class="quick-play-btn" data-idx="${idx}">
                <i data-lucide="play"></i>
            </button>
        `;
        qCard.querySelector(".quick-play-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            playSongAt(idx);
        });
        qCard.addEventListener("click", () => playSongAt(idx));
        dom.quickGrid.appendChild(qCard);
    });

    // Tarjetas recomendadas (Abajo en cuadricula más grande)
    SONGS_DATABASE.forEach((song, idx) => {
        const mCard = document.createElement("div");
        mCard.className = "music-card";
        mCard.innerHTML = `
            <div class="card-img-container">
                <img src="${song.cover}" alt="${song.title}" class="card-img">
                <button class="card-play-btn" data-idx="${idx}">
                    <i data-lucide="play"></i>
                </button>
            </div>
            <h4 class="card-title">${song.title}</h4>
            <p class="card-artist">${song.artist}</p>
        `;
        mCard.querySelector(".card-play-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            playSongAt(idx);
        });
        mCard.addEventListener("click", () => playSongAt(idx));
        dom.recommendedGrid.appendChild(mCard);
    });
    
    lucide.createIcons();
}

// ==========================================================================
// MOTOR DE REPRODUCCIÓN (HTML5 Audio + YouTube Iframe API Bridge)
// ==========================================================================
function loadSong(index, shouldPlay = true) {
    if (index < 0 || index >= state.playlist.length) return;
    
    state.currentSongIndex = index;
    const song = state.playlist[index];
    
    // Detenemos los dos reproductores para evitar colisiones
    audioEngine.pause();
    if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
    }
    
    // Actualizamos UI de metadatos inferiores
    dom.playerTitle.textContent = song.title;
    dom.playerArtist.textContent = song.artist;
    dom.playerCover.src = song.cover;
    dom.musicStageCover.src = song.cover;
    
    // Actualiza Fondo Cinemático
    dom.cinematicBg.style.backgroundImage = `url('${song.cover}')`;
    
    // Actualizar Botón Favoritos (Corazón)
    if (state.likedSongs.includes(song.id)) {
        dom.btnPlayerLike.classList.add("liked");
    } else {
        dom.btnPlayerLike.classList.remove("liked");
    }
    
    // Preparar el motor correcto
    if (state.currentMode === "video") {
        // En modo video, nos apoyamos completamente en el Iframe de YouTube
        if (ytPlayer && isYTApiLoaded) {
            ytPlayer.cueVideoById(song.youtubeId);
            if (shouldPlay) {
                ytPlayer.playVideo();
                state.isPlaying = true;
            }
        }
    } else {
        // En modo música o karaoke, usamos el audio HTML5 local (más estable, sin anuncios)
        audioEngine.src = song.audioUrl;
        audioEngine.load();
        if (shouldPlay) {
            audioEngine.play()
                .then(() => { state.isPlaying = true; updatePlayPauseUI(); })
                .catch(err => console.log("Interacción requerida para reproducción:", err));
        }
    }
    
    state.isPlaying = shouldPlay;
    updatePlayPauseUI();
    
    // Generar las letras para el Karaoke
    renderKaraokeLyrics(song.lyrics);
    
    // Iniciar el interval de sincronización de la barra de progreso
    startProgressTimer();
    
    // Resaltar la fila de la tabla si está abierta la biblioteca
    highlightActiveTrackRow();
}

function playSongAt(index) {
    loadSong(index, true);
}

function togglePlayPause() {
    const song = state.playlist[state.currentSongIndex];
    if (!song) return;
    
    if (state.isPlaying) {
        // Pausar
        if (state.currentMode === "video" && ytPlayer) {
            ytPlayer.pauseVideo();
        } else {
            audioEngine.pause();
        }
        state.isPlaying = false;
    } else {
        // Reproducir
        if (state.currentMode === "video" && ytPlayer) {
            ytPlayer.playVideo();
        } else {
            audioEngine.play().catch(e => console.log(e));
        }
        state.isPlaying = true;
    }
    
    updatePlayPauseUI();
}

function updatePlayPauseUI() {
    if (state.isPlaying) {
        dom.btnPlayPause.innerHTML = `<i data-lucide="pause" style="fill: black;"></i>`;
        dom.vinylDisc.classList.add("playing");
    } else {
        dom.btnPlayPause.innerHTML = `<i data-lucide="play" style="fill: black; margin-left: 2px;"></i>`;
        dom.vinylDisc.classList.remove("playing");
    }
    lucide.createIcons();
}

function nextTrack() {
    let nextIndex = state.currentSongIndex + 1;
    if (state.isShuffle) {
        nextIndex = Math.floor(Math.random() * state.playlist.length);
    } else if (nextIndex >= state.playlist.length) {
        nextIndex = 0;
    }
    loadSong(nextIndex, true);
}

function prevTrack() {
    let prevIndex = state.currentSongIndex - 1;
    if (prevIndex < 0) {
        prevIndex = state.playlist.length - 1;
    }
    loadSong(prevIndex, true);
}

function handleTrackEnded() {
    if (state.isRepeat) {
        loadSong(state.currentSongIndex, true);
    } else {
        nextTrack();
    }
}

// Sincronización del tiempo actual y barra de progreso
function startProgressTimer() {
    if (updateInterval) clearInterval(updateInterval);
    
    updateInterval = setInterval(() => {
        let currentTime = 0;
        let duration = 0;
        
        if (state.currentMode === "video" && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
            currentTime = ytPlayer.getCurrentTime() || 0;
            duration = ytPlayer.getDuration() || 1;
        } else {
            currentTime = audioEngine.currentTime || 0;
            duration = audioEngine.duration || 1;
        }
        
        if (isNaN(duration) || duration === 0) duration = 1;
        
        // Actualizamos textos de la UI
        dom.currentTimeText.textContent = formatTime(currentTime);
        dom.totalDurationText.textContent = formatTime(duration);
        
        // Mover barra visual
        const percent = (currentTime / duration) * 100;
        dom.progressBarFill.style.width = `${percent}%`;
        dom.progressHandle.style.left = `${percent}%`;
        
        // Sincronizar Karaoke
        if (state.currentMode === "karaoke") {
            syncKaraokeLyrics(currentTime);
        }
    }, 200);
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Control manual del timeline (Drag / Scrubbing)
function handleScrubbing(e) {
    const rect = dom.progressBarTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    let percent = Math.max(0, Math.min(1, clickX / width));
    
    let duration = 0;
    if (state.currentMode === "video" && ytPlayer) {
        duration = ytPlayer.getDuration() || 0;
        ytPlayer.seekTo(percent * duration, true);
    } else {
        duration = audioEngine.duration || 0;
        audioEngine.currentTime = percent * duration;
    }
    
    dom.progressBarFill.style.width = `${percent * 100}%`;
    dom.progressHandle.style.left = `${percent * 100}%`;
}

// Control del Volumen
function updateVolume(percent) {
    state.volume = Math.max(0, Math.min(1, percent));
    
    audioEngine.volume = state.volume;
    if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
        ytPlayer.setVolume(state.volume * 100);
    }
    
    dom.volumeSliderFill.style.width = `${state.volume * 100}%`;
    dom.volumeHandle.style.left = `${state.volume * 100}%`;
    
    // Actualiza ícono volumen
    if (state.volume === 0 || state.isMuted) {
        dom.btnMute.innerHTML = `<i data-lucide="volume-x"></i>`;
    } else if (state.volume < 0.4) {
        dom.btnMute.innerHTML = `<i data-lucide="volume-1"></i>`;
    } else {
        dom.btnMute.innerHTML = `<i data-lucide="volume-2"></i>`;
    }
    lucide.createIcons();
}

function toggleMute() {
    state.isMuted = !state.isMuted;
    if (state.isMuted) {
        audioEngine.volume = 0;
        if (ytPlayer && typeof ytPlayer.mute === 'function') ytPlayer.mute();
        dom.btnMute.innerHTML = `<i data-lucide="volume-x"></i>`;
        dom.volumeSliderFill.style.width = `0%`;
        dom.volumeHandle.style.left = `0%`;
    } else {
        audioEngine.volume = state.volume;
        if (ytPlayer && typeof ytPlayer.unMute === 'function') ytPlayer.unMute();
        updateVolume(state.volume);
    }
    lucide.createIcons();
}

// ==========================================================================
// SISTEMA DE LETRAS SINCRONIZADAS (KARAOKE ENGINE)
// ==========================================================================
function renderKaraokeLyrics(lyrics) {
    dom.lyricsWrapper.innerHTML = "";
    
    if (!lyrics || lyrics.length === 0) {
        dom.lyricsWrapper.innerHTML = `<p class="lyric-line no-lyrics">Letras de Karaoke no disponibles para esta canción.</p>`;
        return;
    }
    
    lyrics.forEach((line, idx) => {
        const pLine = document.createElement("p");
        pLine.className = `lyric-line ${idx === 0 ? 'active' : ''}`;
        pLine.textContent = line.text;
        pLine.dataset.time = line.time;
        
        // Permite saltar al segundo de la canción al hacer clic sobre una línea
        pLine.addEventListener("click", () => {
            if (state.currentMode === "video" && ytPlayer) {
                ytPlayer.seekTo(line.time, true);
            } else {
                audioEngine.currentTime = line.time;
            }
        });
        
        dom.lyricsWrapper.appendChild(pLine);
    });
}

let lastLyricIndex = -1;
function syncKaraokeLyrics(currentTime) {
    const lines = dom.lyricsWrapper.querySelectorAll(".lyric-line");
    if (lines.length === 0 || lines[0].classList.contains("no-lyrics")) return;
    
    let activeIdx = 0;
    
    // Buscamos la línea que calza mejor con el tiempo actual
    for (let i = 0; i < lines.length; i++) {
        const lineTime = parseFloat(lines[i].dataset.time);
        if (currentTime >= lineTime) {
            activeIdx = i;
        } else {
            break;
        }
    }
    
    // Evitamos repintados innecesarios si la línea no ha cambiado
    if (activeIdx !== lastLyricIndex) {
        lastLyricIndex = activeIdx;
        
        // Removemos clase activa de todos
        lines.forEach(l => l.classList.remove("active"));
        
        // Activamos línea correspondiente
        const activeLine = lines[activeIdx];
        if (activeLine) {
            activeLine.classList.add("active");
            
            // Calculamos el desplazamiento del scroll para centrar la letra
            const containerHeight = dom.lyricsScrollContainer.clientHeight;
            const lineOffsetTop = activeLine.offsetTop;
            const lineHeight = activeLine.clientHeight;
            
            // Hacemos scroll suave centrado
            dom.lyricsScrollContainer.scrollTop = lineOffsetTop - (containerHeight / 2) + (lineHeight / 2);
        }
    }
}

// ==========================================================================
// PANEL DE SELECCIÓN DE MODOS (MÚSICA - VIDEO - KARAOKE)
// ==========================================================================
function selectPlayMode(mode) {
    state.currentMode = mode;
    
    // Actualizar botones de modo UI
    dom.btnModeMusic.classList.remove("active");
    dom.btnModeVideo.classList.remove("active");
    dom.btnModeKaraoke.classList.remove("active");
    
    if (mode === "music") dom.btnModeMusic.classList.add("active");
    if (mode === "video") dom.btnModeVideo.classList.add("active");
    if (mode === "karaoke") dom.btnModeKaraoke.classList.add("active");
    
    // En las vistas secundarias (Buscador), no se muestran estos paneles
    if (state.currentView !== "search") {
        updateActiveModePanel();
    }
    
    // Recargar pista bajo el nuevo motor (si cambia a video necesita YT, si es música el HTML5 Audio)
    loadSong(state.currentSongIndex, state.isPlaying);
}

function updateActiveModePanel() {
    dom.panelModeMusic.classList.add("hidden");
    dom.panelModeVideo.classList.add("hidden");
    dom.panelModeKaraoke.classList.add("hidden");
    
    if (state.currentMode === "music") dom.panelModeMusic.classList.remove("hidden");
    if (state.currentMode === "video") dom.panelModeVideo.classList.remove("hidden");
    if (state.currentMode === "karaoke") dom.panelModeKaraoke.classList.remove("hidden");
}

// ==========================================================================
// DETALLE DE LA PLAYLIST / BIBLIOTECA
// ==========================================================================
function renderPlaylistDetails(playlistId) {
    dom.playlistTracksList.innerHTML = "";
    
    if (playlistId === "favorites") {
        dom.playlistDetailsTitle.textContent = "Canciones Favoritas";
        dom.playlistDetailsDesc = "Tus pistas favoritas seleccionadas a mano.";
        
        // Filtramos canciones favoritas
        const favoriteSongs = SONGS_DATABASE.filter(s => state.likedSongs.includes(s.id));
        
        if (favoriteSongs.length === 0) {
            dom.playlistTracksList.innerHTML = `
                <div style="padding: 40px; text-align: center; color: hsl(var(--color-text-muted));">
                    <i data-lucide="heart" style="width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.5;"></i>
                    <p>Aún no tienes canciones favoritas guardadas.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        favoriteSongs.forEach((song, idx) => {
            // Mapeamos el índice real en la DB general
            const realIdx = SONGS_DATABASE.findIndex(s => s.id === song.id);
            createTrackRow(song, idx + 1, realIdx);
        });
    }
    lucide.createIcons();
    highlightActiveTrackRow();
}

function createTrackRow(song, displayNum, realIndex) {
    const row = document.createElement("div");
    row.className = `track-row ${realIndex === state.currentSongIndex ? 'playing-row' : ''}`;
    row.dataset.idx = realIndex;
    row.innerHTML = `
        <span class="row-num">${displayNum}</span>
        <span class="row-num-playing"><i data-lucide="volume-2" style="width: 16px; height: 16px;"></i></span>
        <div class="row-title-block">
            <img src="${song.cover}" alt="Portada" class="row-cover">
            <div class="row-meta">
                <span class="row-title-text">${song.title}</span>
                <span class="row-artist-text">${song.artist}</span>
            </div>
        </div>
        <span class="row-album-text">${song.album}</span>
        <span class="row-duration-text">${song.duration}</span>
    `;
    row.addEventListener("click", () => playSongAt(realIndex));
    dom.playlistTracksList.appendChild(row);
}

function highlightActiveTrackRow() {
    const rows = dom.playlistTracksList.querySelectorAll(".track-row");
    rows.forEach(row => {
        const rowIdx = parseInt(row.dataset.idx);
        if (rowIdx === state.currentSongIndex) {
            row.classList.add("playing-row");
        } else {
            row.classList.remove("playing-row");
        }
    });
}

// ==========================================================================
// BUSCADOR EN TIEMPO REAL
// ==========================================================================
function handleSearch(query) {
    if (!query || query.trim() === "") {
        switchView("home");
        return;
    }
    
    switchView("search");
    dom.searchResultsList.innerHTML = "";
    
    const results = SONGS_DATABASE.filter(song => 
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        song.artist.toLowerCase().includes(query.toLowerCase()) ||
        song.album.toLowerCase().includes(query.toLowerCase())
    );
    
    if (results.length === 0) {
        dom.searchResultsList.innerHTML = `
            <div style="padding: 40px; text-align: center; color: hsl(var(--color-text-muted));">
                <p>No se encontraron resultados para "${query}"</p>
            </div>
        `;
        return;
    }
    
    results.forEach((song, idx) => {
        const realIdx = SONGS_DATABASE.findIndex(s => s.id === song.id);
        const row = document.createElement("div");
        row.className = `track-row ${realIdx === state.currentSongIndex ? 'playing-row' : ''}`;
        row.innerHTML = `
            <span class="row-num">${idx + 1}</span>
            <div class="row-title-block">
                <img src="${song.cover}" alt="Portada" class="row-cover">
                <div class="row-meta">
                    <span class="row-title-text">${song.title}</span>
                    <span class="row-artist-text">${song.artist}</span>
                </div>
            </div>
            <span class="row-album-text">${song.album}</span>
            <span class="row-duration-text">${song.duration}</span>
        `;
        row.addEventListener("click", () => {
            playSongAt(realIdx);
            switchView("home");
            dom.searchInput.value = "";
        });
        dom.searchResultsList.appendChild(row);
    });
}

// ==========================================================================
// FAVORITOS Y PERSISTENCIA (LOCALSTORAGE)
// ==========================================================================
function toggleLikeCurrentSong() {
    const songId = state.playlist[state.currentSongIndex].id;
    const likeIndex = state.likedSongs.indexOf(songId);
    
    if (likeIndex > -1) {
        state.likedSongs.splice(likeIndex, 1);
        dom.btnPlayerLike.classList.remove("liked");
    } else {
        state.likedSongs.push(songId);
        dom.btnPlayerLike.classList.add("liked");
        // Animación micro de latido al corazón
        dom.btnPlayerLike.style.transform = "scale(1.3)";
        setTimeout(() => dom.btnPlayerLike.style.transform = "scale(1)", 200);
    }
    
    localStorage.setItem("likedSongs", JSON.stringify(state.likedSongs));
    
    // Si estamos viendo la biblioteca de favoritos, refrescarla en vivo
    if (state.currentView === "playlist") {
        renderPlaylistDetails("favorites");
    }
}

// ==========================================================================
// INTERACTIVIDAD Y REGISTRO DE EVENTOS (EVENT LISTENERS)
// ==========================================================================
function initEventListeners() {
    // Navegación Sidebar
    dom.menuHome.addEventListener("click", (e) => { e.preventDefault(); switchView("home"); });
    dom.menuSearch.addEventListener("click", (e) => { e.preventDefault(); switchView("search"); dom.searchInput.focus(); });
    dom.menuLibrary.addEventListener("click", (e) => { e.preventDefault(); switchView("playlist", "favorites"); });
    
    // Selector de Modo
    dom.btnModeMusic.addEventListener("click", () => selectPlayMode("music"));
    dom.btnModeVideo.addEventListener("click", () => selectPlayMode("video"));
    dom.btnModeKaraoke.addEventListener("click", () => selectPlayMode("karaoke"));
    
    // Botones Multimedia Inferior
    dom.btnPlayPause.addEventListener("click", togglePlayPause);
    dom.btnNext.addEventListener("click", nextTrack);
    dom.btnPrev.addEventListener("click", prevTrack);
    
    dom.btnShuffle.addEventListener("click", () => {
        state.isShuffle = !state.isShuffle;
        dom.btnShuffle.classList.toggle("active", state.isShuffle);
    });
    
    dom.btnRepeat.addEventListener("click", () => {
        state.isRepeat = !state.isRepeat;
        dom.btnRepeat.classList.toggle("active", state.isRepeat);
    });
    
    dom.btnPlayerLike.addEventListener("click", toggleLikeCurrentSong);
    
    // Eventos de barra de progreso (Click)
    dom.progressBarTrack.addEventListener("click", handleScrubbing);
    
    // Barra de volumen (Click)
    dom.volumeSliderTrack.addEventListener("click", (e) => {
        const rect = dom.volumeSliderTrack.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        updateVolume(clickX / width);
    });
    
    dom.btnMute.addEventListener("click", toggleMute);
    
    // Buscador en tiempo real
    dom.searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
    
    // Fin de canción HTML5
    audioEngine.addEventListener("ended", handleTrackEnded);
}

// ==========================================================================
// VISUALIZADOR DE AUDIO CANVAS (Simulado estético interactivo)
// ==========================================================================
let canvasCtx = null;
let visualizerAnimationId = null;

function initVisualizer() {
    const canvas = dom.audioVisualizerCanvas;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    canvasCtx = canvas.getContext("2d");
    
    // Re-dimensionado automático del canvas en cambio de pantalla (Mandamiento #5)
    window.addEventListener("resize", () => {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    });
}

function drawVisualizer() {
    if (!canvasCtx) return;
    
    const canvas = dom.audioVisualizerCanvas;
    const width = canvas.width;
    const height = canvas.height;
    
    canvasCtx.clearRect(0, 0, width, height);
    
    const barWidth = 6;
    const barGap = 4;
    const barsCount = Math.floor(width / (barWidth + barGap));
    
    // Gradiente verde neón OTD a azul translúcido
    const gradient = canvasCtx.createLinearGradient(0, height, 0, 0);
    gradient.addColorStop(0, "rgba(29, 185, 84, 0.1)");
    gradient.addColorStop(0.5, "rgba(29, 185, 84, 0.7)");
    gradient.addColorStop(1, "rgba(50, 230, 110, 0.9)");
    
    canvasCtx.fillStyle = gradient;
    
    const time = Date.now() * 0.003;
    
    for (let i = 0; i < barsCount; i++) {
        let barHeight = 0;
        
        if (state.isPlaying) {
            // Ondas matemáticas sinusoidales aleatorias para dar ilusión de analizador real
            const wave1 = Math.sin(i * 0.15 + time) * 35;
            const wave2 = Math.cos(i * 0.05 - time * 1.5) * 20;
            const wave3 = Math.sin(i * 0.3 + time * 2) * 10;
            
            barHeight = Math.max(5, (wave1 + wave2 + wave3) + (height * 0.4));
            
            // Atenuación en los bordes izquierdo/derecho
            const edgeFactor = Math.sin((i / barsCount) * Math.PI);
            barHeight *= edgeFactor;
        } else {
            // Estado inactivo (Ondas planas muy sutiles de respiración)
            barHeight = 4 + Math.sin(i * 0.1 + time * 0.2) * 3;
        }
        
        // Renderizado simétrico del ecualizador
        const x = i * (barWidth + barGap);
        const y = height - barHeight;
        
        // Dibujamos las barras con bordes redondeados sutiles
        canvasCtx.beginPath();
        canvasCtx.roundRect(x, y, barWidth, barHeight, 3);
        canvasCtx.fill();
    }
    
    visualizerAnimationId = requestAnimationFrame(drawVisualizer);
}

// Ejecuta bucle del visualizador
drawVisualizer();
