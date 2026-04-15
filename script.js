/* ═══════════════════════════════════════════════════
   ELYATIFY — Music Player Logic
   Structure:
     1. Data
     2. State
     3. DOM References
     4. Utility Functions
     5. Render Functions
     6. Playback Functions
     7. Queue Functions
     8. Theme Functions
     9. Search Functions
    10. Event Listeners
    11. Init
   ═══════════════════════════════════════════════════ */

/* ══════════════════════════════════════
   1. DATA
══════════════════════════════════════ */
const albums = [
  {
    id: 1,
    title: "Silakbo",
    artist: "Cup of Jones",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/0f/b1/bb0fb116-d017-2a94-dab6-0a82a60ecd29/cover.jpg/1000x1000bb.jpg",
    cover: ["#7c3aed", "#0ea5e9"],
    songs: [
      { title: "Bagyo",          duration: "3:47", pattern: ["G4:0.5","B4:0.5","D5:1","E5:0.5"],   bpm: 88, liked: false, audio: "music/Silakbo/Bagyo.mp3" },
      { title: "Wine",           duration: "3:39", pattern: ["E4:0.5","G4:0.5","A4:1","B4:0.5"],   bpm: 92, liked: false, audio: "music/Silakbo/Wine.mp3" },
      { title: "Kanelang Mata",  duration: "3:29", pattern: ["C5:0.5","B4:0.5","G4:1","E4:1"],     bpm: 90, liked: false, audio: "music/Silakbo/Kanelang Mata.mp3" },
      { title: "Bubog",          duration: "4:17", pattern: ["D4:0.5","F4:0.5","G4:0.5","A4:0.5"], bpm: 96, liked: false, audio: "music/Silakbo/Bubog.mp3" },
      { title: "Siping",         duration: "4:15", pattern: ["B4:0.75","A4:0.75","G4:0.75","E4:0.75"], bpm: 94, liked: false, audio: "music/Silakbo/Siping.mp3" }
    ]
  },
  {
    id: 2,
    title: "Langit Bughaw",
    artist: "December Avenue",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f1/e3/d4/f1e3d47a-5200-e503-d6ed-2a88597c832b/196922355318_Cover.jpg/1000x1000bb.jpg",
    cover: ["#0f766e", "#facc15"],
    songs: [
      { title: "Bulong",                    duration: "4:30", pattern: ["C4:0.5","E4:0.5","G4:1","B4:0.5"],   bpm: 80, liked: false, audio: "music/Langit Bughaw/Bulong.mp3" },
      { title: "Kung 'Di Rin Lang Ikaw",    duration: "4:31", pattern: ["D4:0.5","F4:0.5","A4:1","B4:0.5"],   bpm: 84, liked: false, audio: "music/Langit Bughaw/Kung Di Rin Lang Ikaw.mp3" },
      { title: "Sa Ngalan Ng Pag-Ibig",     duration: "4:45", pattern: ["E4:0.5","G4:0.5","A4:0.5","C5:0.5"], bpm: 90, liked: false, audio: "music/Langit Bughaw/Sa Ngalan Ng Pag-Ibig.mp3" },
      { title: "Huling Sandali",            duration: "5:43", pattern: ["G4:0.5","A4:0.5","B4:0.5","C5:0.5"], bpm: 88, liked: false, audio: "music/Langit Bughaw/Huling_Sandali.mp3" },
      { title: "Sa Dulo Ng Walang Hanggan", duration: "5:42", pattern: ["A4:1","G4:1","F4:1","E4:1"],         bpm: 82, liked: false, audio: "music/Langit Bughaw/Sa Dulo Ng Walang Hanggan.mp3" }
    ]
  },
  {
    id: 3,
    title: "Nicole",
    artist: "NIKI",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6e/ff/43/6eff434b-8a53-3704-41d9-9cf34cb57f41/190296083709.jpg/1000x1000bb.jpg",
    cover: ["#db2777", "#f97316"],
    songs: [
      { title: "Before",                      duration: "3:54", pattern: ["F4:0.5","A4:0.5","C5:1","E5:0.5"],   bpm: 88, liked: false, audio: "music/Nicole/Before.mp3" },
      { title: "High School in Jakarta",       duration: "3:40", pattern: ["G4:0.5","B4:0.5","D5:1","G5:0.5"],  bpm: 92, liked: false, audio: "music/Nicole/High School in Jakarta.mp3" },
      { title: "Backburner",                   duration: "3:53", pattern: ["E4:0.75","G4:0.75","A4:0.75","B4:0.75"], bpm: 96, liked: false, audio: "music/Nicole/Backburner.mp3" },
      { title: "Keeping Tabs",                 duration: "2:58", pattern: ["C5:0.5","B4:0.5","A4:1","G4:1"],    bpm: 90, liked: false, audio: "music/Nicole/Keeping Tabs.mp3" },
      { title: "The Apartment We Won't Share", duration: "2:30", pattern: ["D4:0.5","F4:0.5","A4:1","C5:0.5"], bpm: 86, liked: false, audio: "music/Nicole/The Apartment We Won't Share.mp3" }
    ]
  },
  {
    id: 4,
    title: "Simula at Wakas",
    artist: "SB19",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/83/59/e8/8359e8c9-f520-9a8a-6756-9eeef822be86/196873065076.jpg/1000x1000bb.jpg",
    cover: ["#0ea5e9", "#16a34a"],
    songs: [
      { title: "DAM",                    duration: "3:29", pattern: ["D4:0.5","F4:0.5","A4:1","D5:0.5"],   bpm: 101, liked: false, audio: "music/Simula at Wakas/DAM.mp3" },
      { title: "Time",                   duration: "3:48", pattern: ["E4:0.5","G4:0.5","B4:1","C5:0.5"],   bpm: 90,  liked: false, audio: "music/Simula at Wakas/Time.mp3" },
      { title: "8TonBall",               duration: "3:29", pattern: ["F4:0.75","A4:0.75","C5:0.75","D5:0.75"], bpm: 98, liked: false, audio: "music/Simula at Wakas/8TonBall.mp3" },
      { title: "Quit",                   duration: "4:43", pattern: ["G4:0.5","E4:0.5","D4:1","C4:0.5"],   bpm: 92,  liked: false, audio: "music/Simula at Wakas/Quit.mp3" },
      { title: "Shooting for the Stars", duration: "3:57", pattern: ["A4:1","G4:1","F4:1","E4:1"],         bpm: 88,  liked: false, audio: "music/Simula at Wakas/Shooting for the Stars.mp3" }
    ]
  },
  {
    id: 5,
    title: "Lover",
    artist: "Taylor Swift",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/49/3d/ab/493dab54-f920-9043-6181-80993b8116c9/19UMGIM53909.rgb.jpg/1000x1000bb.jpg",
    cover: ["#e11d48", "#f59e0b"],
    songs: [
      { title: "I Forgot That You Existed", duration: "2:52", pattern: ["C5:0.5","B4:0.5","A4:1","G4:0.5"], bpm: 100, liked: false, audio: "music/Lover/I Forgot That You Existed.mp3" },
      { title: "Cruel Summer",              duration: "2:59", pattern: ["E4:0.5","G4:0.5","A4:0.5","B4:0.5"], bpm: 110, liked: false, audio: "music/Lover/Cruel Summer.mp3" },
      { title: "Lover",                     duration: "3:41", pattern: ["G4:0.5","B4:0.5","D5:1","E5:0.5"], bpm: 80,  liked: false, audio: "music/Lover/Lover.mp3" },
      { title: "The Man",                   duration: "3:20", pattern: ["A4:1","C5:1","B4:1","G4:1"],       bpm: 95,  liked: false, audio: "music/Lover/The Man.mp3" },
      { title: "The Archer",                duration: "3:29", pattern: ["D4:0.5","F4:0.5","E4:1","C4:1"],   bpm: 85,  liked: false, audio: "music/Lover/The Archer.mp3" }
    ]
  }
];

const NOTE_FREQUENCIES = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0,
  A4: 440.0,  B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
  F5: 698.46, G5: 783.99, A5: 880.0
};

/* ══════════════════════════════════════
   2. STATE
══════════════════════════════════════ */
let state = {
  currentAlbumIndex: 0,
  currentTrackIndex: 0,
  isPlaying: false,
  queue: [],
  searchQuery: '',
  generatedBlobs: new Map(),
  isDark: true,
};

/* ══════════════════════════════════════
   3. DOM REFERENCES
══════════════════════════════════════ */
const dom = {
  audioPlayer:    document.getElementById('audioPlayer'),
  searchInput:    document.getElementById('searchInput'),
  searchClear:    document.getElementById('searchClear'),
  featuredAlbums: document.getElementById('featuredAlbums'),
  songList:       document.getElementById('songList'),
  albumTitle:     document.getElementById('albumTitle'),
  albumArtist:    document.getElementById('albumArtist'),
  albumMeta:      document.getElementById('albumMeta'),
  albumHero:      document.getElementById('albumHero'),
  songCount:      document.getElementById('songCount'),
  songsTitle:     document.getElementById('songsTitle'),
  playPauseBtn:   document.getElementById('playPauseBtn'),
  nextBtn:        document.getElementById('nextBtn'),
  prevBtn:        document.getElementById('prevBtn'),
  progress:       document.getElementById('progress'),
  progressFill:   document.getElementById('progressFill'),
  timeCurrent:    document.getElementById('timeCurrent'),
  timeDuration:   document.getElementById('timeDuration'),
  volume:         document.getElementById('volume'),
  volumeFill:     document.getElementById('volumeFill'),
  playerTitle:    document.getElementById('playerTitle'),
  playerSubtitle: document.getElementById('playerSubtitle'),
  playerThumbnail:document.getElementById('playerThumbnail'),
  footerTitle:    document.getElementById('footerTitle'),
  footerSubtitle: document.getElementById('footerSubtitle'),
  footerThumbnail:document.getElementById('footerThumbnail'),
  footerLikeBtn:  document.getElementById('footerLikeBtn'),
  playAlbumBtn:   document.getElementById('playAlbumBtn'),
  playCurrentBtn: document.getElementById('playCurrentBtn'),
  shuffleBtn:     document.getElementById('shuffleBtn'),
  themeBtn:       document.getElementById('themeBtn'),
  themeIcon:      document.getElementById('themeIcon'),
  clearQueueBtn:  document.getElementById('clearQueueBtn'),
  queueList:      document.getElementById('queueList'),
  queueAlbum:     document.getElementById('queueAlbum'),
  queueEmpty:     document.getElementById('queueEmpty'),
  playingIndicator: document.getElementById('playingIndicator'),
  footerIndicator:  document.getElementById('footerPlayingIndicator'),
  sidebar:        document.getElementById('sidebar'),
  sidebarOverlay: document.getElementById('sidebarOverlay'),
  hamburgerBtn:   document.getElementById('hamburgerBtn'),
  sidebarClose:   document.getElementById('sidebarClose'),
  heroSongCount:  document.getElementById('heroSongCount'),
  heroAlbumCount: document.getElementById('heroAlbumCount'),
  iconPlay:       document.querySelector('.icon-play'),
  iconPause:      document.querySelector('.icon-pause'),
};

/* ══════════════════════════════════════
   4. UTILITY FUNCTIONS
══════════════════════════════════════ */

/** Format seconds → "m:ss" */
function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/** Parse "m:ss" → total seconds */
function parseDuration(duration) {
  const [m, s] = duration.split(':').map(Number);
  return m * 60 + s;
}

/** Build a CSS background value from colors/url */
function makeTrackCover(colors, url) {
  if (url) {
    return `linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.18)), url(${url}) center/cover no-repeat`;
  }
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
}

/** Highlight query matches inside text */
function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  return escaped.replace(regex, '<mark class="song-highlight">$1</mark>');
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/** Get initials from album title */
function getInitials(title) {
  return title.split(' ').map(w => w[0]).join('').slice(0, 3);
}

/* ══════════════════════════════════════
   5. RENDER FUNCTIONS
══════════════════════════════════════ */

/** Render the album grid cards */
function renderFeaturedAlbums() {
  dom.featuredAlbums.innerHTML = '';
  albums.forEach((album, index) => {
    const isSelected = index === state.currentAlbumIndex;
    const card = document.createElement('button');
    card.className = `card${isSelected ? ' selected' : ''}`;
    card.type = 'button';
    card.innerHTML = `
      <div class="album-cover" style="background: ${makeTrackCover(album.cover, album.coverUrl)}">
        ${album.coverUrl ? '' : `<span>${getInitials(album.title)}</span>`}
      </div>
      <div>
        <h3>${escapeHtml(album.title)}</h3>
        <p>${escapeHtml(album.artist)}</p>
      </div>
    `;
    card.addEventListener('click', () => selectAlbum(index));
    dom.featuredAlbums.appendChild(card);
  });
}

/** Render the current album header info */
function renderCurrentAlbum() {
  const album = albums[state.currentAlbumIndex];
  dom.albumTitle.textContent = album.title;
  dom.albumArtist.textContent = album.artist;
  const cover = makeTrackCover(album.cover, album.coverUrl);
  dom.albumHero.style.background = cover;
  dom.footerThumbnail.style.background = cover;

  // Update hero disc color to match album
  if (dom.heroDisc) {
    dom.heroDisc.style.background = `conic-gradient(from 0deg, ${album.cover[0]}, ${album.cover[1]}, ${album.cover[0]})`;
  }
}

/** Render song list — pass search results or null for current album songs */
function renderSongs(results = null) {
  const album = albums[state.currentAlbumIndex];
  const items = results || album.songs.map((song, i) => ({
    song, albumIndex: state.currentAlbumIndex, trackIndex: i, album
  }));

  // Update metadata
  dom.songsTitle.textContent = state.searchQuery ? 'Search Results' : 'Track List';
  dom.songCount.textContent = `${items.length} ${items.length === 1 ? 'song' : 'songs'}`;
  dom.albumMeta.textContent = state.searchQuery
    ? `Results for "${state.searchQuery}"`
    : `${album.songs.length} tracks · Music Playlist`;

  // Build list
  dom.songList.innerHTML = '';
  items.forEach((item, listIndex) => {
    const { song, albumIndex, trackIndex, album: itemAlbum } = item;
    const isActive = albumIndex === state.currentAlbumIndex && trackIndex === state.currentTrackIndex && state.isPlaying;
    const row = document.createElement('div');
    row.className = `song-item${isActive ? ' active' : ''}`;

    row.innerHTML = `
      <span class="song-track-num">${isActive ? '♪' : listIndex + 1}</span>
      <div class="song-left">
        <p class="song-title">${highlightText(song.title, state.searchQuery)}</p>
        <p class="song-subtitle">${escapeHtml(itemAlbum.title)} · ${escapeHtml(itemAlbum.artist)}</p>
      </div>
      <div class="song-actions">
        <button class="icon-btn" data-action="play"  data-album="${albumIndex}" data-track="${trackIndex}" title="Play">▶</button>
        <button class="icon-btn" data-action="queue" data-album="${albumIndex}" data-track="${trackIndex}" title="Add to queue">＋</button>
        <button class="icon-btn${song.liked ? ' liked' : ''}" data-action="like"  data-album="${albumIndex}" data-track="${trackIndex}" title="${song.liked ? 'Unlike' : 'Like'}">
          ${song.liked ? '♥' : '♡'}
        </button>
        <span class="track-duration">${song.duration}</span>
      </div>
    `;

    // Delegate button clicks
    row.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const { action, album: ai, track: ti } = e.currentTarget.dataset;
        const aIdx = Number(ai), tIdx = Number(ti);
        if (action === 'play')  playTrack(tIdx, aIdx);
        if (action === 'queue') addToQueue(aIdx, tIdx);
        if (action === 'like')  toggleLike(aIdx, tIdx);
      });
    });

    // Click anywhere on row to play
    row.addEventListener('click', () => playTrack(trackIndex, albumIndex));
    dom.songList.appendChild(row);
  });
}

/** Render queue sidebar */
function renderQueue() {
  dom.queueList.innerHTML = '';
  const hasItems = state.queue.length > 0;

  dom.queueAlbum.textContent = hasItems ? `Queue (${state.queue.length} tracks)` : 'No queue yet';
  dom.queueEmpty.classList.toggle('visible', !hasItems);

  state.queue.forEach((item, index) => {
    const album = albums[item.albumIndex];
    const song = album.songs[item.trackIndex];
    const coverBg = makeTrackCover(album.cover, album.coverUrl);

    const row = document.createElement('div');
    row.className = 'queue-item';
    row.innerHTML = `
      <div class="queue-thumb" style="background: ${coverBg}"></div>
      <div class="queue-item-info">
        <p class="q-title">${escapeHtml(song.title)}</p>
        <p class="q-sub">${escapeHtml(album.artist)}</p>
      </div>
      <button class="queue-remove" data-index="${index}" title="Remove">✕</button>
    `;

    row.querySelector('.queue-remove').addEventListener('click', e => {
      e.stopPropagation();
      state.queue.splice(index, 1);
      renderQueue();
    });

    row.addEventListener('click', () => playTrack(item.trackIndex, item.albumIndex));
    dom.queueList.appendChild(row);
  });
}

/* ══════════════════════════════════════
   6. PLAYBACK FUNCTIONS
══════════════════════════════════════ */

/** Play a specific track */
function playTrack(trackIndex, albumIndex = state.currentAlbumIndex) {
  const album = albums[albumIndex];
  const song = album.songs[trackIndex];

  state.currentAlbumIndex = albumIndex;
  state.currentTrackIndex = trackIndex;
  state.isPlaying = true;

  const url = getAudioUrl(song, albumIndex);
  dom.audioPlayer.src = url;
  dom.audioPlayer.volume = Number(dom.volume.value);
  dom.audioPlayer.play().catch(() => {});

  updatePlayerInfo(album, song);
  updatePlayPauseButton();
  renderFeaturedAlbums();
  renderCurrentAlbum();
  renderSongs(state.searchQuery ? searchSongs(state.searchQuery) : null);
}

/** Update player UI with current track info */
function updatePlayerInfo(album, song) {
  dom.playerTitle.textContent = song.title;
  dom.playerSubtitle.textContent = `${album.artist} · ${song.duration}`;
  dom.footerTitle.textContent = song.title;
  dom.footerSubtitle.textContent = `${album.title} · ${album.artist}`;

  const cover = makeTrackCover(album.cover, album.coverUrl);
  dom.playerThumbnail.style.background = cover;
  dom.footerThumbnail.style.background = cover;

  // Update footer like button
  dom.footerLikeBtn.textContent = song.liked ? '♥' : '♡';
  dom.footerLikeBtn.classList.toggle('liked', song.liked);
}

/** Update play/pause button icons */
function updatePlayPauseButton() {
  dom.iconPlay.style.display  = state.isPlaying ? 'none' : 'block';
  dom.iconPause.style.display = state.isPlaying ? 'block' : 'none';

  // Toggle EQ animations
  dom.playingIndicator?.classList.toggle('active', state.isPlaying);
  dom.footerIndicator?.classList.toggle('active', state.isPlaying);
}

/** Update progress bar as audio plays */
function updateProgress() {
  const { currentTime, duration } = dom.audioPlayer;
  if (!duration || isNaN(duration)) return;

  const pct = (currentTime / duration) * 100;
  dom.progress.value = pct;
  dom.progressFill.style.width = `${pct}%`;
  dom.timeCurrent.textContent = formatTime(currentTime);
  dom.timeDuration.textContent = formatTime(duration);
}

/** Seek to position when progress bar is moved */
function seekTrack() {
  if (!dom.audioPlayer.duration) return;
  dom.audioPlayer.currentTime = (dom.progress.value / 100) * dom.audioPlayer.duration;
}

/** Next track (dequeues if there's a queue) */
function nextTrack() {
  if (state.queue.length > 0) {
    const next = state.queue.shift();
    renderQueue();
    playTrack(next.trackIndex, next.albumIndex);
    return;
  }
  const album = albums[state.currentAlbumIndex];
  const nextIndex = (state.currentTrackIndex + 1) % album.songs.length;
  playTrack(nextIndex, state.currentAlbumIndex);
}

/** Previous track */
function previousTrack() {
  // If we're past 3 seconds, restart current track
  if (dom.audioPlayer.currentTime > 3) {
    dom.audioPlayer.currentTime = 0;
    return;
  }
  const album = albums[state.currentAlbumIndex];
  const prevIndex = (state.currentTrackIndex - 1 + album.songs.length) % album.songs.length;
  playTrack(prevIndex, state.currentAlbumIndex);
}

/** Shuffle — pick a random track from all albums */
function shuffleTrack() {
  const allTracks = albums.flatMap((album, albumIndex) =>
    album.songs.map((_, trackIndex) => ({ albumIndex, trackIndex }))
  );
  const random = allTracks[Math.floor(Math.random() * allTracks.length)];
  playTrack(random.trackIndex, random.albumIndex);
}

/* ══════════════════════════════════════
   AUDIO GENERATION (Fallback)
══════════════════════════════════════ */

/** Get audio URL — real file or synthesized fallback */
function getAudioUrl(song, albumIndex) {
  if (song.audio) return song.audio;

  const key = `${albums[albumIndex].id}-${song.title}`;
  if (state.generatedBlobs.has(key)) return state.generatedBlobs.get(key);

  const sampleRate = 44100;
  const duration = parseDuration(song.duration);
  const bufferSize = sampleRate * duration;
  const audioBuffer = new Float32Array(bufferSize);
  const notes = song.pattern.map(token => {
    const [name, length] = token.split(':');
    return { freq: NOTE_FREQUENCIES[name] || 440, length: Number(length) };
  });

  const secondsPerBeat = 60 / song.bpm;
  let pointer = 0, noteIndex = 0;
  while (pointer < duration) {
    const note = notes[noteIndex % notes.length];
    const noteDuration = secondsPerBeat * note.length;
    const startSample = Math.floor(pointer * sampleRate);
    const endSample = Math.min(bufferSize, Math.floor((pointer + noteDuration) * sampleRate));
    for (let i = startSample; i < endSample; i++) {
      const t = (i - startSample) / sampleRate;
      const envelope = Math.sin(Math.PI * (i - startSample) / (endSample - startSample));
      audioBuffer[i] += 0.18 * Math.sin(2 * Math.PI * note.freq * t) * envelope;
    }
    pointer += noteDuration;
    noteIndex++;
  }

  const wavBytes = new ArrayBuffer(44 + bufferSize * 2);
  const view = new DataView(wavBytes);
  function ws(offset, str) { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); }
  ws(0, 'RIFF'); view.setUint32(4, 36 + bufferSize * 2, true);
  ws(8, 'WAVE'); ws(12, 'fmt '); view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  ws(36, 'data'); view.setUint32(40, bufferSize * 2, true);
  let offset = 44;
  for (let i = 0; i < bufferSize; i++) {
    const sample = Math.max(-1, Math.min(1, audioBuffer[i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  const blob = new Blob([view], { type: 'audio/wav' });
  const url = URL.createObjectURL(blob);
  state.generatedBlobs.set(key, url);
  return url;
}

/* ══════════════════════════════════════
   7. QUEUE FUNCTIONS
══════════════════════════════════════ */

function addToQueue(albumIndex, trackIndex) {
  state.queue.push({ albumIndex, trackIndex });
  renderQueue();

  // Quick feedback animation on the button
  const btn = dom.songList.querySelector(`[data-action="queue"][data-album="${albumIndex}"][data-track="${trackIndex}"]`);
  if (btn) {
    btn.textContent = '✓';
    btn.style.color = 'var(--accent)';
    setTimeout(() => { btn.textContent = '＋'; btn.style.color = ''; }, 1200);
  }
}

function clearQueue() {
  state.queue = [];
  renderQueue();
}

/* ══════════════════════════════════════
   8. LIKE & ALBUM SELECT
══════════════════════════════════════ */

function toggleLike(albumIndex, trackIndex) {
  albums[albumIndex].songs[trackIndex].liked ^= true;
  const song = albums[albumIndex].songs[trackIndex];

  // Update footer like if this is the current track
  if (albumIndex === state.currentAlbumIndex && trackIndex === state.currentTrackIndex) {
    dom.footerLikeBtn.textContent = song.liked ? '♥' : '♡';
    dom.footerLikeBtn.classList.toggle('liked', song.liked);
  }

  updateLikedBadge();

  // If currently viewing liked songs, refresh the view
  if (dom.albumTitle.textContent === 'Liked Songs') {
    showLikedSongs();
    return;
  }

  renderSongs(state.searchQuery ? searchSongs(state.searchQuery) : null);
}

function selectAlbum(index) {
  state.currentAlbumIndex = index;
  state.currentTrackIndex = 0;
  state.searchQuery = '';
  dom.searchInput.value = '';
  dom.searchClear.classList.remove('visible');
  renderFeaturedAlbums();
  renderCurrentAlbum();
  renderSongs();
  renderSidebarAlbums();

  // Smooth scroll to detail section
  document.querySelector('.album-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ══════════════════════════════════════
   9. THEME
══════════════════════════════════════ */

/** Dark/light mode toggle with localStorage persistence */
function toggleTheme() {
  state.isDark = !state.isDark;
  applyTheme();
  localStorage.setItem('elyatify-theme', state.isDark ? 'dark' : 'light');
}

function applyTheme() {
  document.body.classList.toggle('dark-theme',  state.isDark);
  document.body.classList.toggle('light-theme', !state.isDark);
  dom.themeIcon.textContent = state.isDark ? '☀️' : '🌙';

  // Sync hardcoded rgba values that can't use CSS vars (search results flash etc.)
  const root = document.documentElement;
  if (state.isDark) {
    root.style.setProperty('--accent',      '#f5a623');
    root.style.setProperty('--accent-2',    '#e8445a');
    root.style.setProperty('--accent-glow', 'rgba(245,166,35,0.28)');
    root.style.setProperty('--accent-soft', 'rgba(245,166,35,0.13)');
    root.style.setProperty('--glass-border','rgba(255,200,80,0.10)');
    root.style.setProperty('--text',        '#fdf4e7');
    root.style.setProperty('--muted',       '#7a5f70');
  } else {
    root.style.setProperty('--accent',      '#d4820a');
    root.style.setProperty('--accent-2',    '#c42b42');
    root.style.setProperty('--accent-glow', 'rgba(212,130,10,0.22)');
    root.style.setProperty('--accent-soft', 'rgba(212,130,10,0.11)');
    root.style.setProperty('--glass-border','rgba(245,166,35,0.18)');
    root.style.setProperty('--text',        '#1a0f00');
    root.style.setProperty('--muted',       '#9c7040');
  }
}

function loadSavedTheme() {
  const saved = localStorage.getItem('elyatify-theme');
  if (saved === 'light') {
    state.isDark = false;
    applyTheme();
  }
}

/* ══════════════════════════════════════
   10. SEARCH
══════════════════════════════════════ */

function searchSongs(query) {
  const q = query.trim().toLowerCase();
  return albums.flatMap((album, albumIndex) =>
    album.songs
      .map((song, trackIndex) => ({ song, albumIndex, trackIndex, album }))
      .filter(({ song }) =>
        song.title.toLowerCase().includes(q) ||
        album.title.toLowerCase().includes(q) ||
        album.artist.toLowerCase().includes(q)
      )
  );
}

function handleSearch() {
  state.searchQuery = dom.searchInput.value.trim();
  dom.searchClear.classList.toggle('visible', state.searchQuery.length > 0);

  if (state.searchQuery) {
    const results = searchSongs(state.searchQuery);
    dom.albumTitle.textContent = `Search: ${state.searchQuery}`;
    dom.albumArtist.textContent = `${results.length} ${results.length === 1 ? 'match' : 'matches'} found`;
    dom.albumHero.style.background = 'linear-gradient(135deg, rgba(245,166,35,0.42), rgba(232,68,90,0.35))';
    renderSongs(results);

    // Scroll to song list results after a short delay to let DOM update
    clearTimeout(state._searchScrollTimer);
    state._searchScrollTimer = setTimeout(() => {
      const songListSection = document.querySelector('.album-detail');
      if (songListSection) {
        const offset = 100; // account for sticky topbar height
        const top = songListSection.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });

        // Flash the panel to signal results appeared
        songListSection.classList.remove('search-flash');
        void songListSection.offsetWidth; // force reflow to restart animation
        songListSection.classList.add('search-flash');
        setTimeout(() => songListSection.classList.remove('search-flash'), 800);
      }
    }, 80);
  } else {
    renderCurrentAlbum();
    renderSongs();
  }
}

/* ══════════════════════════════════════
   SIDEBAR MOBILE TOGGLE
══════════════════════════════════════ */

function openSidebar() {
  dom.sidebar.classList.add('open');
  dom.sidebarOverlay.classList.add('active');
  dom.sidebarOverlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  dom.sidebar.classList.remove('open');
  dom.sidebarOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ══════════════════════════════════════
   VOLUME FILL SYNC
══════════════════════════════════════ */
function syncVolumeFill() {
  const pct = Number(dom.volume.value) * 100;
  dom.volumeFill.style.width = `${pct}%`;
}

/* ══════════════════════════════════════
   10. EVENT LISTENERS
══════════════════════════════════════ */

// Audio events
dom.audioPlayer.addEventListener('timeupdate', updateProgress);
dom.audioPlayer.addEventListener('ended', nextTrack);

// Playback controls
dom.playPauseBtn.addEventListener('click', () => {
  if (!dom.audioPlayer.src || dom.audioPlayer.src === window.location.href) {
    playTrack(state.currentTrackIndex, state.currentAlbumIndex);
    return;
  }
  if (dom.audioPlayer.paused) {
    dom.audioPlayer.play();
    state.isPlaying = true;
  } else {
    dom.audioPlayer.pause();
    state.isPlaying = false;
  }
  updatePlayPauseButton();
});

dom.nextBtn.addEventListener('click', nextTrack);
dom.prevBtn.addEventListener('click', previousTrack);

// Progress
dom.progress.addEventListener('input', () => {
  seekTrack();
  dom.progressFill.style.width = `${dom.progress.value}%`;
});

// Volume
dom.volume.addEventListener('input', () => {
  dom.audioPlayer.volume = Number(dom.volume.value);
  syncVolumeFill();
});

// Hero buttons
dom.playAlbumBtn.addEventListener('click',   () => playTrack(0, state.currentAlbumIndex));
dom.playCurrentBtn.addEventListener('click', () => playTrack(state.currentTrackIndex, state.currentAlbumIndex));
dom.shuffleBtn.addEventListener('click',     shuffleTrack);

// Footer like button
dom.footerLikeBtn.addEventListener('click', () => {
  toggleLike(state.currentAlbumIndex, state.currentTrackIndex);
});

// Theme
dom.themeBtn.addEventListener('click', toggleTheme);

// Search
dom.searchInput.addEventListener('input', handleSearch);

// Press Enter to jump to results immediately
dom.searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && state.searchQuery) {
    const section = document.querySelector('.album-detail');
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }
  if (e.key === 'Escape') {
    dom.searchInput.value = '';
    handleSearch();
    dom.searchInput.blur();
  }
});
dom.searchClear.addEventListener('click', () => {
  dom.searchInput.value = '';
  handleSearch();
  dom.searchInput.focus();
});

/* ══════════════════════════════════════
   SIDEBAR ALBUM LIST
══════════════════════════════════════ */

/** Render clickable album list in sidebar */
function renderSidebarAlbums() {
  const container = document.getElementById('sidebarAlbumList');
  if (!container) return;
  container.innerHTML = '';
  albums.forEach((album, index) => {
    const btn = document.createElement('button');
    btn.className = `library-btn sidebar-album-btn${index === state.currentAlbumIndex ? ' sidebar-album-active' : ''}`;
    btn.dataset.albumIndex = index;
    btn.innerHTML = `
      <span class="sidebar-album-thumb" style="background:${makeTrackCover(album.cover, album.coverUrl)}"></span>
      <span class="sidebar-album-info">
        <span class="sidebar-album-title">${escapeHtml(album.title)}</span>
        <span class="sidebar-album-artist">${escapeHtml(album.artist)}</span>
      </span>
    `;
    btn.addEventListener('click', () => {
      selectAlbum(index);
      setActiveNav('navHome');
      closeSidebar();
    });
    container.appendChild(btn);
  });
}

/** Show all liked songs across every album */
function showLikedSongs() {
  const liked = albums.flatMap((album, albumIndex) =>
    album.songs
      .map((song, trackIndex) => ({ song, albumIndex, trackIndex, album }))
      .filter(({ song }) => song.liked)
  );

  dom.albumTitle.textContent   = 'Liked Songs';
  dom.albumArtist.textContent  = `${liked.length} liked ${liked.length === 1 ? 'track' : 'tracks'}`;
  dom.albumMeta.textContent    = 'Your favourites across all albums';
  dom.albumHero.style.background = 'linear-gradient(135deg, rgba(232,68,90,0.55), rgba(245,166,35,0.40))';
  dom.songsTitle.textContent   = 'Liked Songs';
  dom.songCount.textContent    = `${liked.length} ${liked.length === 1 ? 'song' : 'songs'}`;
  state.searchQuery            = '';
  dom.searchInput.value        = '';
  dom.searchClear.classList.remove('visible');

  if (liked.length === 0) {
    dom.songList.innerHTML = `
      <div style="text-align:center;padding:40px 16px;color:var(--muted)">
        <div style="font-size:2.5rem;margin-bottom:12px">♡</div>
        <p style="font-weight:700;color:var(--text-secondary);margin-bottom:6px">No liked songs yet</p>
        <span style="font-size:0.85rem">Tap ♡ on any track to like it</span>
      </div>`;
  } else {
    renderSongs(liked);
  }

  scrollToSection('.album-detail', 100);
}

/** Update the liked songs badge count in nav */
function updateLikedBadge() {
  const count = albums.reduce((sum, album) =>
    sum + album.songs.filter(s => s.liked).length, 0);
  const badge = document.getElementById('likedBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }
}

// ── Sidebar nav helpers ──

function setActiveNav(id) {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
}

function scrollToSection(selector, offset = 100) {
  const el = document.querySelector(selector);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

// HOME — reset everything, scroll to top
document.getElementById('navHome')?.addEventListener('click', () => {
  setActiveNav('navHome');
  // Clear search
  state.searchQuery = '';
  dom.searchInput.value = '';
  dom.searchClear.classList.remove('visible');
  renderCurrentAlbum();
  renderSongs();
  renderFeaturedAlbums();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeSidebar();
});

// SEARCH — focus search bar and scroll to it
document.getElementById('navSearch')?.addEventListener('click', () => {
  setActiveNav('navSearch');
  dom.searchInput.focus();
  dom.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  closeSidebar();
});

// LIKED SONGS — show all liked songs from every album
document.getElementById('navLiked')?.addEventListener('click', () => {
  setActiveNav('navLiked');
  showLikedSongs();
  closeSidebar();
});

// SHUFFLE — pick a random track
document.getElementById('navShuffle')?.addEventListener('click', () => {
  setActiveNav('navHome'); // reset active back to home after shuffle
  shuffleTrack();
  closeSidebar();
  // brief flash on shuffle button
  const btn = document.getElementById('navShuffle');
  btn.classList.add('active');
  setTimeout(() => { setActiveNav('navHome'); }, 600);
});

// Clear queue
dom.clearQueueBtn.addEventListener('click', clearQueue);

// Mobile sidebar
dom.hamburgerBtn.addEventListener('click', openSidebar);
dom.sidebarClose.addEventListener('click', closeSidebar);
dom.sidebarOverlay.addEventListener('click', closeSidebar);

/* ══════════════════════════════════════
   11. INIT
══════════════════════════════════════ */

function init() {
  // Dynamically count totals from data — stays accurate if albums/songs are added or removed
  const totalSongs  = albums.reduce((sum, a) => sum + a.songs.length, 0);
  const totalAlbums = albums.length;
  if (dom.heroSongCount)  dom.heroSongCount.textContent  = totalSongs;
  if (dom.heroAlbumCount) dom.heroAlbumCount.textContent = totalAlbums;

  loadSavedTheme();
  syncVolumeFill();
  renderFeaturedAlbums();
  renderCurrentAlbum();
  renderSongs();
  renderQueue();
  renderSidebarAlbums();
  updateLikedBadge();
}

init();