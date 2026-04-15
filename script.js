/* ═══════════════════════════════════════════════════════════
   ELYATIFY — Music Player Logic v2.0
   Fully modular, accessible, performance-optimised
   ═══════════════════════════════════════════════════════════ */

'use strict';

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
      { title: "Bagyo",         duration: "3:47", pattern: ["G4:0.5","B4:0.5","D5:1","E5:0.5"],      bpm: 88, liked: false, audio: "music/Silakbo/Bagyo.mp3" },
      { title: "Wine",          duration: "3:39", pattern: ["E4:0.5","G4:0.5","A4:1","B4:0.5"],      bpm: 92, liked: false, audio: "music/Silakbo/Wine.mp3" },
      { title: "Kanelang Mata", duration: "3:29", pattern: ["C5:0.5","B4:0.5","G4:1","E4:1"],        bpm: 90, liked: false, audio: "music/Silakbo/Kanelang Mata.mp3" },
      { title: "Bubog",         duration: "4:17", pattern: ["D4:0.5","F4:0.5","G4:0.5","A4:0.5"],   bpm: 96, liked: false, audio: "music/Silakbo/Bubog.mp3" },
      { title: "Siping",        duration: "4:15", pattern: ["B4:0.75","A4:0.75","G4:0.75","E4:0.75"],bpm: 94, liked: false, audio: "music/Silakbo/Siping.mp3" }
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
      { title: "Before",                       duration: "3:54", pattern: ["F4:0.5","A4:0.5","C5:1","E5:0.5"],        bpm: 88, liked: false, audio: "music/Nicole/Before.mp3" },
      { title: "High School in Jakarta",        duration: "3:40", pattern: ["G4:0.5","B4:0.5","D5:1","G5:0.5"],       bpm: 92, liked: false, audio: "music/Nicole/High School in Jakarta.mp3" },
      { title: "Backburner",                    duration: "3:53", pattern: ["E4:0.75","G4:0.75","A4:0.75","B4:0.75"],  bpm: 96, liked: false, audio: "music/Nicole/Backburner.mp3" },
      { title: "Keeping Tabs",                  duration: "2:58", pattern: ["C5:0.5","B4:0.5","A4:1","G4:1"],         bpm: 90, liked: false, audio: "music/Nicole/Keeping Tabs.mp3" },
      { title: "The Apartment We Won't Share",  duration: "2:30", pattern: ["D4:0.5","F4:0.5","A4:1","C5:0.5"],       bpm: 86, liked: false, audio: "music/Nicole/The Apartment We Won't Share.mp3" }
    ]
  },
  {
    id: 4,
    title: "Simula at Wakas",
    artist: "SB19",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/83/59/e8/8359e8c9-f520-9a8a-6756-9eeef822be86/196873065076.jpg/1000x1000bb.jpg",
    cover: ["#0ea5e9", "#16a34a"],
    songs: [
      { title: "DAM",                    duration: "3:29", pattern: ["D4:0.5","F4:0.5","A4:1","D5:0.5"],        bpm: 101, liked: false, audio: "music/Simula at Wakas/DAM.mp3" },
      { title: "Time",                   duration: "3:48", pattern: ["E4:0.5","G4:0.5","B4:1","C5:0.5"],        bpm: 90,  liked: false, audio: "music/Simula at Wakas/Time.mp3" },
      { title: "8TonBall",               duration: "3:29", pattern: ["F4:0.75","A4:0.75","C5:0.75","D5:0.75"],  bpm: 98,  liked: false, audio: "music/Simula at Wakas/8TonBall.mp3" },
      { title: "Quit",                   duration: "4:43", pattern: ["G4:0.5","E4:0.5","D4:1","C4:0.5"],        bpm: 92,  liked: false, audio: "music/Simula at Wakas/Quit.mp3" },
      { title: "Shooting for the Stars", duration: "3:57", pattern: ["A4:1","G4:1","F4:1","E4:1"],              bpm: 88,  liked: false, audio: "music/Simula at Wakas/Shooting for the Stars.mp3" }
    ]
  },
  {
    id: 5,
    title: "Lover",
    artist: "Taylor Swift",
    coverUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/49/3d/ab/493dab54-f920-9043-6181-80993b8116c9/19UMGIM53909.rgb.jpg/1000x1000bb.jpg",
    cover: ["#e11d48", "#f59e0b"],
    songs: [
      { title: "I Forgot That You Existed", duration: "2:52", pattern: ["C5:0.5","B4:0.5","A4:1","G4:0.5"],    bpm: 100, liked: false, audio: "music/Lover/I Forgot That You Existed.mp3" },
      { title: "Cruel Summer",              duration: "2:59", pattern: ["E4:0.5","G4:0.5","A4:0.5","B4:0.5"],  bpm: 110, liked: false, audio: "music/Lover/Cruel Summer.mp3" },
      { title: "Lover",                     duration: "3:41", pattern: ["G4:0.5","B4:0.5","D5:1","E5:0.5"],    bpm: 80,  liked: false, audio: "music/Lover/Lover.mp3" },
      { title: "The Man",                   duration: "3:20", pattern: ["A4:1","C5:1","B4:1","G4:1"],          bpm: 95,  liked: false, audio: "music/Lover/The Man.mp3" },
      { title: "The Archer",                duration: "3:29", pattern: ["D4:0.5","F4:0.5","E4:1","C4:1"],      bpm: 85,  liked: false, audio: "music/Lover/The Archer.mp3" }
    ]
  }
];

const NOTE_FREQUENCIES = {
  C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392.00,
  A4:440.00, B4:493.88, C5:523.25, D5:587.33, E5:659.25,
  F5:698.46, G5:783.99, A5:880.00
};

/* ══════════════════════════════════════
   2. STATE
══════════════════════════════════════ */
const state = {
  currentAlbumIndex: 0,
  currentTrackIndex: 0,
  isPlaying: false,
  queue: [],
  searchQuery: '',
  generatedBlobs: new Map(),
  isDark: true,
  isMuted: false,
  lastVolume: 0.8,
  _searchScrollTimer: null,
  _toastTimer: null,
};

/* ══════════════════════════════════════
   3. DOM REFERENCES
══════════════════════════════════════ */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelector(sel);

const dom = {
  audioPlayer:     $('audioPlayer'),
  searchInput:     $('searchInput'),
  searchClear:     $('searchClear'),
  featuredAlbums:  $('featuredAlbums'),
  songList:        $('songList'),
  albumTitle:      $('albumTitle'),
  albumArtist:     $('albumArtist'),
  albumMeta:       $('albumMeta'),
  albumHero:       $('albumHero'),
  songCount:       $('songCount'),
  songsTitle:      $('songsTitle'),
  detailStats:     $('detailStats'),
  playPauseBtn:    $('playPauseBtn'),
  nextBtn:         $('nextBtn'),
  prevBtn:         $('prevBtn'),
  progress:        $('progress'),
  progressFill:    $('progressFill'),
  timeCurrent:     $('timeCurrent'),
  timeDuration:    $('timeDuration'),
  volume:          $('volume'),
  volumeFill:      $('volumeFill'),
  volBtn:          $('volBtn'),
  volIconUp:       $('volIconUp'),
  volIconMute:     $('volIconMute'),
  playerTitle:     $('playerTitle'),
  playerSubtitle:  $('playerSubtitle'),
  playerThumbnail: $('playerThumbnail'),
  footerTitle:     $('footerTitle'),
  footerSubtitle:  $('footerSubtitle'),
  footerThumbnail: $('footerThumbnail'),
  footerLikeBtn:   $('footerLikeBtn'),
  npLikeBtn:       $('npLikeBtn'),
  playAlbumBtn:    $('playAlbumBtn'),
  playCurrentBtn:  $('playCurrentBtn'),
  shuffleBtn:      $('shuffleBtn'),
  themeBtn:        $('themeBtn'),
  clearQueueBtn:   $('clearQueueBtn'),
  queueList:       $('queueList'),
  queueAlbum:      $('queueAlbum'),
  queueEmpty:      $('queueEmpty'),
  playingIndicator:$('playingIndicator'),
  footerIndicator: $('footerPlayingIndicator'),
  sidebar:         $('sidebar'),
  sidebarOverlay:  $('sidebarOverlay'),
  hamburgerBtn:    $('hamburgerBtn'),
  sidebarClose:    $('sidebarClose'),
  heroDisc:        $('heroDisc'),
  coverPlayOverlay:$('coverPlayOverlay'),
  iconPlay:        $$('.icon-play'),
  iconPause:       $$('.icon-pause'),
  themeMoon:       $$('.theme-icon--moon'),
  themeSun:        $$('.theme-icon--sun'),
};

/* ══════════════════════════════════════
   4. UTILITIES
══════════════════════════════════════ */

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function parseDuration(str) {
  const [m, s] = str.split(':').map(Number);
  return (m * 60) + (s || 0);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const safeQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escaped.replace(new RegExp(`(${safeQ})`, 'gi'), '<mark class="song-highlight">$1</mark>');
}

function makeCoverBg(colors, url) {
  if (url) {
    return `linear-gradient(rgba(0,0,0,0.14),rgba(0,0,0,0.14)), url(${url}) center/cover no-repeat`;
  }
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
}

function getInitials(title) {
  return title.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

/** Show a brief toast notification */
function showToast(msg, duration = 1800) {
  let toast = $$('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(state._toastTimer);
  state._toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

/** Haptic feedback on supported devices */
function haptic(pattern = [8]) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

/* ══════════════════════════════════════
   5. RENDER FUNCTIONS
══════════════════════════════════════ */

function renderAlbumGrid() {
  dom.featuredAlbums.innerHTML = '';
  albums.forEach((album, idx) => {
    const isSelected = idx === state.currentAlbumIndex;
    const card = document.createElement('button');
    card.className = `album-card${isSelected ? ' selected' : ''}`;
    card.type = 'button';
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-label', `${album.title} by ${album.artist}${isSelected ? ', currently selected' : ''}`);
    card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    card.style.setProperty('--i', idx);

    card.innerHTML = `
      <div
        class="album-cover-thumb"
        style="background: ${makeCoverBg(album.cover, album.coverUrl)}"
        aria-hidden="true"
      >
        ${album.coverUrl ? '' : `<span>${getInitials(album.title)}</span>`}
        <div class="album-cover-hover-icon">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><polygon points="5 3 19 12 5 21"/></svg>
        </div>
      </div>
      <div>
        <h3>${escapeHtml(album.title)}</h3>
        <p>${escapeHtml(album.artist)}</p>
      </div>
    `;

    card.addEventListener('click', () => selectAlbum(idx));
    dom.featuredAlbums.appendChild(card);
  });
}

function renderAlbumDetail() {
  const album = albums[state.currentAlbumIndex];
  dom.albumTitle.textContent = album.title;
  dom.albumArtist.textContent = album.artist;
  dom.detailStats.textContent = `${album.songs.length} tracks`;

  const cover = makeCoverBg(album.cover, album.coverUrl);
  dom.albumHero.style.background = cover;
  dom.footerThumbnail.style.background = cover;

  // Spin the vinyl when playing this album
  if (dom.heroDisc) {
    dom.heroDisc.style.background = `radial-gradient(circle at 50% 50%,
      ${album.cover[0]}cc 0%,
      ${album.cover[1]}aa 40%,
      #1a1020 100%
    )`;
  }
}

function renderSongs(results = null) {
  const album = albums[state.currentAlbumIndex];
  const items = results || album.songs.map((song, i) => ({
    song, albumIndex: state.currentAlbumIndex, trackIndex: i, album
  }));

  dom.songsTitle.textContent = state.searchQuery ? 'Search Results' : 'Track List';
  dom.songCount.textContent  = `${items.length} ${items.length === 1 ? 'song' : 'songs'}`;
  dom.albumMeta.textContent  = state.searchQuery
    ? `Results for "${state.searchQuery}"`
    : `${album.songs.length} tracks · Music Playlist`;

  dom.songList.innerHTML = '';

  if (items.length === 0) {
    dom.songList.innerHTML = `
      <div style="text-align:center;padding:40px 16px;color:var(--text-muted)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" width="40" height="40" style="margin:0 auto 14px;display:block;opacity:0.4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <p style="font-weight:700;color:var(--text-secondary);margin-bottom:6px">No results found</p>
        <span style="font-size:0.82rem">Try a different search term</span>
      </div>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  items.forEach((item, listIdx) => {
    const { song, albumIndex, trackIndex, album: itemAlbum } = item;
    const isActive = albumIndex === state.currentAlbumIndex
      && trackIndex === state.currentTrackIndex
      && state.isPlaying;

    const row = document.createElement('div');
    row.className = `song-item${isActive ? ' active' : ''}`;
    row.setAttribute('role', 'listitem');
    row.setAttribute('aria-label', `${song.title} by ${itemAlbum.artist}, ${song.duration}${isActive ? ', now playing' : ''}`);
    row.style.setProperty('--i', listIdx);
    row.tabIndex = 0;

    row.innerHTML = `
      <span class="song-num" aria-hidden="true">${isActive ? '♪' : listIdx + 1}</span>
      <div class="song-info">
        <p class="song-title">${highlightText(song.title, state.searchQuery)}</p>
        <p class="song-meta">${escapeHtml(itemAlbum.title)} · ${escapeHtml(itemAlbum.artist)}</p>
      </div>
      <div class="song-actions" role="group" aria-label="Track actions">
        <button
          class="icon-btn"
          data-action="play" data-album="${albumIndex}" data-track="${trackIndex}"
          title="Play ${escapeHtml(song.title)}"
          aria-label="Play ${escapeHtml(song.title)}"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true"><polygon points="5 3 19 12 5 21"/></svg>
        </button>
        <button
          class="icon-btn"
          data-action="queue" data-album="${albumIndex}" data-track="${trackIndex}"
          title="Add to queue"
          aria-label="Add ${escapeHtml(song.title)} to queue"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="14" height="14" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <button
          class="icon-btn${song.liked ? ' liked' : ''}"
          data-action="like" data-album="${albumIndex}" data-track="${trackIndex}"
          title="${song.liked ? 'Unlike' : 'Like'} track"
          aria-label="${song.liked ? 'Unlike' : 'Like'} ${escapeHtml(song.title)}"
          aria-pressed="${song.liked}"
        >${song.liked ? '♥' : '♡'}</button>
        <span class="track-duration" aria-label="Duration: ${song.duration}">${song.duration}</span>
      </div>
    `;

    // Delegate button events
    row.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const { action, album: ai, track: ti } = e.currentTarget.dataset;
        const aIdx = +ai, tIdx = +ti;
        if (action === 'play')  { haptic(); playTrack(tIdx, aIdx); }
        if (action === 'queue') { haptic(); addToQueue(aIdx, tIdx, e.currentTarget); }
        if (action === 'like')  { haptic([5]); toggleLike(aIdx, tIdx); }
      });
    });

    // Row click = play
    row.addEventListener('click', () => { haptic(); playTrack(trackIndex, albumIndex); });

    // Keyboard: Enter or Space
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        playTrack(trackIndex, albumIndex);
      }
    });

    fragment.appendChild(row);
  });

  dom.songList.appendChild(fragment);
}

function renderQueue() {
  dom.queueList.innerHTML = '';
  const hasItems = state.queue.length > 0;
  dom.queueAlbum.textContent = hasItems ? `Queue · ${state.queue.length} track${state.queue.length > 1 ? 's' : ''}` : 'No queue yet';
  dom.queueEmpty.classList.toggle('visible', !hasItems);

  const fragment = document.createDocumentFragment();

  state.queue.forEach((item, idx) => {
    const album = albums[item.albumIndex];
    const song = album.songs[item.trackIndex];
    const row = document.createElement('div');
    row.className = 'queue-item';
    row.setAttribute('role', 'listitem');
    row.setAttribute('aria-label', `${song.title} by ${album.artist}, queue position ${idx + 1}`);
    row.tabIndex = 0;

    row.innerHTML = `
      <div class="queue-thumb" style="background:${makeCoverBg(album.cover, album.coverUrl)}" aria-hidden="true"></div>
      <div class="queue-item-info">
        <p class="q-title">${escapeHtml(song.title)}</p>
        <p class="q-sub">${escapeHtml(album.artist)}</p>
      </div>
      <button class="queue-remove" data-idx="${idx}" title="Remove from queue" aria-label="Remove ${escapeHtml(song.title)} from queue">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="12" height="12" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    row.querySelector('.queue-remove').addEventListener('click', e => {
      e.stopPropagation();
      state.queue.splice(+e.currentTarget.dataset.idx, 1);
      renderQueue();
    });

    row.addEventListener('click', () => { haptic(); playTrack(item.trackIndex, item.albumIndex); });
    fragment.appendChild(row);
  });

  dom.queueList.appendChild(fragment);
}

function renderSidebarAlbums() {
  const container = $('sidebarAlbumList');
  if (!container) return;
  container.innerHTML = '';

  albums.forEach((album, idx) => {
    const btn = document.createElement('button');
    btn.className = `library-btn sidebar-album-btn${idx === state.currentAlbumIndex ? ' sidebar-album-active' : ''}`;
    btn.dataset.albumIndex = idx;
    btn.setAttribute('aria-label', `${album.title} by ${album.artist}${idx === state.currentAlbumIndex ? ', selected' : ''}`);
    btn.setAttribute('aria-pressed', idx === state.currentAlbumIndex ? 'true' : 'false');

    btn.innerHTML = `
      <span class="sidebar-album-thumb" style="background:${makeCoverBg(album.cover, album.coverUrl)}" aria-hidden="true"></span>
      <span class="sidebar-album-info">
        <span class="sidebar-album-title">${escapeHtml(album.title)}</span>
        <span class="sidebar-album-artist">${escapeHtml(album.artist)}</span>
      </span>
    `;

    btn.addEventListener('click', () => {
      selectAlbum(idx);
      setActiveNav('navHome');
      closeSidebar();
    });
    container.appendChild(btn);
  });
}

/* ══════════════════════════════════════
   6. PLAYBACK
══════════════════════════════════════ */

function playTrack(trackIndex, albumIndex = state.currentAlbumIndex) {
  const album = albums[albumIndex];
  const song = album.songs[trackIndex];

  state.currentAlbumIndex = albumIndex;
  state.currentTrackIndex = trackIndex;
  state.isPlaying = true;

  dom.audioPlayer.src = getAudioUrl(song, albumIndex);
  dom.audioPlayer.volume = state.isMuted ? 0 : Number(dom.volume.value);
  dom.audioPlayer.play().catch(err => {
    // Autoplay blocked — just set state; user interaction will trigger
    console.warn('Autoplay blocked:', err.message);
  });

  updatePlayerUI(album, song);
  updatePlayPauseUI();
  renderAlbumGrid();
  renderAlbumDetail();
  renderSongs(state.searchQuery ? searchSongs(state.searchQuery) : null);
  renderSidebarAlbums();

  // Spin vinyl
  if (dom.heroDisc) dom.heroDisc.classList.add('spinning');

  // Update page title
  document.title = `${song.title} · ${album.artist} — Elyatify`;
}

function updatePlayerUI(album, song) {
  const cover = makeCoverBg(album.cover, album.coverUrl);

  dom.playerTitle.textContent   = song.title;
  dom.playerSubtitle.textContent = `${album.artist} · ${song.duration}`;
  dom.footerTitle.textContent   = song.title;
  dom.footerSubtitle.textContent = `${album.title} · ${album.artist}`;
  dom.playerThumbnail.style.background = cover;
  dom.footerThumbnail.style.background = cover;

  const likeIcon = song.liked ? '♥' : '♡';
  dom.footerLikeBtn.textContent = likeIcon;
  dom.footerLikeBtn.classList.toggle('liked', song.liked);
  dom.footerLikeBtn.setAttribute('aria-pressed', song.liked);
  dom.npLikeBtn.textContent = likeIcon;
  dom.npLikeBtn.classList.toggle('liked', song.liked);
  dom.npLikeBtn.setAttribute('aria-pressed', song.liked);
}

function updatePlayPauseUI() {
  dom.iconPlay.style.display  = state.isPlaying ? 'none'  : 'block';
  dom.iconPause.style.display = state.isPlaying ? 'block' : 'none';
  dom.playPauseBtn.setAttribute('aria-label', state.isPlaying ? 'Pause' : 'Play');

  const eqActive = state.isPlaying;
  dom.playingIndicator?.classList.toggle('active', eqActive);
  dom.footerIndicator?.classList.toggle('active', eqActive);

  if (dom.heroDisc) {
    dom.heroDisc.style.animationPlayState = state.isPlaying ? 'running' : 'paused';
  }
}

function updateProgress() {
  const { currentTime, duration } = dom.audioPlayer;
  if (!duration || isNaN(duration)) return;

  const pct = (currentTime / duration) * 100;
  dom.progress.value = pct;
  dom.progress.setAttribute('aria-valuenow', Math.round(pct));
  dom.progressFill.style.width = `${pct}%`;
  dom.timeCurrent.textContent = formatTime(currentTime);
  dom.timeDuration.textContent = formatTime(duration);
}

function seekTrack() {
  if (!dom.audioPlayer.duration) return;
  dom.audioPlayer.currentTime = (dom.progress.value / 100) * dom.audioPlayer.duration;
}

function nextTrack() {
  if (state.queue.length > 0) {
    const next = state.queue.shift();
    renderQueue();
    playTrack(next.trackIndex, next.albumIndex);
    return;
  }
  const album = albums[state.currentAlbumIndex];
  playTrack((state.currentTrackIndex + 1) % album.songs.length, state.currentAlbumIndex);
}

function previousTrack() {
  if (dom.audioPlayer.currentTime > 3) {
    dom.audioPlayer.currentTime = 0;
    return;
  }
  const album = albums[state.currentAlbumIndex];
  const prev = (state.currentTrackIndex - 1 + album.songs.length) % album.songs.length;
  playTrack(prev, state.currentAlbumIndex);
}

function shuffleTrack() {
  const all = albums.flatMap((album, ai) =>
    album.songs.map((_, ti) => ({ albumIndex: ai, trackIndex: ti }))
  );
  const random = all[Math.floor(Math.random() * all.length)];
  playTrack(random.trackIndex, random.albumIndex);
}

/* ══════════════════════════════════════
   AUDIO GENERATION (Fallback)
══════════════════════════════════════ */

function getAudioUrl(song, albumIndex) {
  if (song.audio) return song.audio;

  const key = `${albums[albumIndex].id}-${song.title}`;
  if (state.generatedBlobs.has(key)) return state.generatedBlobs.get(key);

  const sampleRate = 44100;
  const dur = parseDuration(song.duration);
  const size = sampleRate * dur;
  const buf = new Float32Array(size);

  const notes = song.pattern.map(tok => {
    const [name, len] = tok.split(':');
    return { freq: NOTE_FREQUENCIES[name] || 440, len: +len };
  });

  const spb = 60 / song.bpm;
  let ptr = 0, ni = 0;

  while (ptr < dur) {
    const note = notes[ni % notes.length];
    const ndur = spb * note.len;
    const st = Math.floor(ptr * sampleRate);
    const en = Math.min(size, Math.floor((ptr + ndur) * sampleRate));
    for (let i = st; i < en; i++) {
      const t = (i - st) / sampleRate;
      const env = Math.sin(Math.PI * (i - st) / (en - st));
      buf[i] += 0.16 * Math.sin(2 * Math.PI * note.freq * t) * env;
    }
    ptr += ndur;
    ni++;
  }

  const wav = new ArrayBuffer(44 + size * 2);
  const v = new DataView(wav);
  const ws = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  ws(0, 'RIFF'); v.setUint32(4, 36 + size * 2, true);
  ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  ws(36, 'data'); v.setUint32(40, size * 2, true);
  let offset = 44;
  for (let i = 0; i < size; i++) {
    const s = Math.max(-1, Math.min(1, buf[i]));
    v.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  const url = URL.createObjectURL(new Blob([v], { type: 'audio/wav' }));
  state.generatedBlobs.set(key, url);
  return url;
}

/* ══════════════════════════════════════
   7. QUEUE
══════════════════════════════════════ */

function addToQueue(albumIndex, trackIndex, btn) {
  state.queue.push({ albumIndex, trackIndex });
  renderQueue();
  showToast('Added to queue ✓');

  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>`;
    btn.style.color = 'var(--accent)';
    setTimeout(() => { btn.innerHTML = orig; btn.style.color = ''; }, 1200);
  }
}

function clearQueue() {
  state.queue = [];
  renderQueue();
  showToast('Queue cleared');
}

/* ══════════════════════════════════════
   8. LIKE
══════════════════════════════════════ */

function toggleLike(albumIndex, trackIndex) {
  albums[albumIndex].songs[trackIndex].liked ^= true;
  const song = albums[albumIndex].songs[trackIndex];
  const likeIcon = song.liked ? '♥' : '♡';

  if (albumIndex === state.currentAlbumIndex && trackIndex === state.currentTrackIndex) {
    dom.footerLikeBtn.textContent = likeIcon;
    dom.footerLikeBtn.classList.toggle('liked', song.liked);
    dom.footerLikeBtn.setAttribute('aria-pressed', song.liked);
    dom.npLikeBtn.textContent = likeIcon;
    dom.npLikeBtn.classList.toggle('liked', song.liked);
    dom.npLikeBtn.setAttribute('aria-pressed', song.liked);
  }

  updateLikedBadge();
  showToast(song.liked ? '♥ Liked!' : 'Removed from liked');

  if (dom.albumTitle.textContent === 'Liked Songs') {
    showLikedSongs();
    return;
  }
  renderSongs(state.searchQuery ? searchSongs(state.searchQuery) : null);
}

function updateLikedBadge() {
  const count = albums.reduce((n, a) => n + a.songs.filter(s => s.liked).length, 0);
  const badge = $('likedBadge');
  if (!badge) return;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
}

function selectAlbum(index) {
  state.currentAlbumIndex = index;
  state.currentTrackIndex = 0;
  state.searchQuery = '';
  dom.searchInput.value = '';
  dom.searchClear.classList.remove('visible');

  renderAlbumGrid();
  renderAlbumDetail();
  renderSongs();
  renderSidebarAlbums();

  $$('.album-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showLikedSongs() {
  const liked = albums.flatMap((album, ai) =>
    album.songs
      .map((song, ti) => ({ song, albumIndex: ai, trackIndex: ti, album }))
      .filter(({ song }) => song.liked)
  );

  dom.albumTitle.textContent  = 'Liked Songs';
  dom.albumArtist.textContent = `${liked.length} liked ${liked.length === 1 ? 'track' : 'tracks'}`;
  dom.albumMeta.textContent   = 'Your favourites across all albums';
  dom.albumHero.style.background = 'linear-gradient(135deg, rgba(224,48,85,0.6), rgba(240,160,48,0.45))';
  dom.songsTitle.textContent  = 'Liked Songs';
  dom.songCount.textContent   = `${liked.length} ${liked.length === 1 ? 'song' : 'songs'}`;
  dom.detailStats.textContent = '';
  state.searchQuery = '';
  dom.searchInput.value = '';
  dom.searchClear.classList.remove('visible');

  if (liked.length === 0) {
    dom.songList.innerHTML = `
      <div style="text-align:center;padding:48px 16px;color:var(--text-muted)">
        <div style="font-size:2.5rem;margin-bottom:14px;opacity:0.4">♡</div>
        <p style="font-weight:700;color:var(--text-secondary);margin-bottom:8px">No liked songs yet</p>
        <span style="font-size:0.82rem">Tap ♡ on any track to like it</span>
      </div>`;
  } else {
    renderSongs(liked);
  }

  scrollToSection('.album-detail', 100);
}

/* ══════════════════════════════════════
   9. THEME
══════════════════════════════════════ */

function toggleTheme() {
  state.isDark = !state.isDark;
  applyTheme();
  localStorage.setItem('elyatify-theme', state.isDark ? 'dark' : 'light');
}

function applyTheme() {
  document.body.classList.toggle('dark-theme',  state.isDark);
  document.body.classList.toggle('light-theme', !state.isDark);
  document.body.dataset.theme = state.isDark ? 'dark' : 'light';

  // Swap moon/sun icons
  if (dom.themeMoon && dom.themeSun) {
    dom.themeMoon.style.display = state.isDark ? 'block' : 'none';
    dom.themeSun.style.display  = state.isDark ? 'none'  : 'block';
  }

  dom.themeBtn.setAttribute('aria-label', state.isDark ? 'Switch to light theme' : 'Switch to dark theme');

  // Sync CSS vars via JS for specificity
  const r = document.documentElement;
  if (state.isDark) {
    r.style.setProperty('--accent',       '#f0a030');
    r.style.setProperty('--accent-2',     '#e03055');
    r.style.setProperty('--accent-glow',  'rgba(240,160,48,0.30)');
    r.style.setProperty('--accent-dim',   'rgba(240,160,48,0.18)');
  } else {
    r.style.setProperty('--accent',       '#c87010');
    r.style.setProperty('--accent-2',     '#b82040');
    r.style.setProperty('--accent-glow',  'rgba(200,112,16,0.22)');
    r.style.setProperty('--accent-dim',   'rgba(200,112,16,0.14)');
  }
}

function loadTheme() {
  const saved = localStorage.getItem('elyatify-theme');
  if (saved === 'light') { state.isDark = false; applyTheme(); }
}

/* ══════════════════════════════════════
   10. SEARCH
══════════════════════════════════════ */

function searchSongs(query) {
  const q = query.trim().toLowerCase();
  return albums.flatMap((album, ai) =>
    album.songs
      .map((song, ti) => ({ song, albumIndex: ai, trackIndex: ti, album }))
      .filter(({ song }) =>
        song.title.toLowerCase().includes(q) ||
        album.title.toLowerCase().includes(q) ||
        album.artist.toLowerCase().includes(q)
      )
  );
}

function handleSearch() {
  state.searchQuery = dom.searchInput.value.trim();
  const hasQuery = state.searchQuery.length > 0;

  dom.searchClear.classList.toggle('visible', hasQuery);
  dom.searchClear.tabIndex = hasQuery ? 0 : -1;

  if (hasQuery) {
    const results = searchSongs(state.searchQuery);
    dom.albumTitle.textContent  = `"${state.searchQuery}"`;
    dom.albumArtist.textContent = `${results.length} ${results.length === 1 ? 'match' : 'matches'} found`;
    dom.albumHero.style.background = 'linear-gradient(135deg, rgba(240,160,48,0.40), rgba(224,48,85,0.32))';
    dom.detailStats.textContent = '';
    renderSongs(results);

    clearTimeout(state._searchScrollTimer);
    state._searchScrollTimer = setTimeout(() => {
      const section = $$('.album-detail');
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
      section.classList.remove('search-flash');
      void section.offsetWidth;
      section.classList.add('search-flash');
      setTimeout(() => section.classList.remove('search-flash'), 900);
    }, 90);
  } else {
    renderAlbumDetail();
    renderSongs();
  }
}

/* ══════════════════════════════════════
   11. VOLUME & MUTE
══════════════════════════════════════ */

function syncVolumeFill() {
  const pct = Number(dom.volume.value) * 100;
  dom.volumeFill.style.width = `${pct}%`;
  dom.volume.setAttribute('aria-valuenow', Math.round(pct));
}

function toggleMute() {
  state.isMuted = !state.isMuted;
  dom.audioPlayer.muted = state.isMuted;
  dom.volIconUp.style.display   = state.isMuted ? 'none'  : 'block';
  dom.volIconMute.style.display = state.isMuted ? 'block' : 'none';
  dom.volBtn.setAttribute('aria-label', state.isMuted ? 'Unmute' : 'Mute');
}

/* ══════════════════════════════════════
   12. SIDEBAR
══════════════════════════════════════ */

function openSidebar() {
  dom.sidebar.classList.add('open');
  dom.sidebarOverlay.classList.add('active');
  dom.sidebarOverlay.style.display = 'block';
  dom.sidebarOverlay.setAttribute('aria-hidden', 'false');
  dom.hamburgerBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  // Trap focus to sidebar on next tick
  setTimeout(() => dom.sidebarClose.focus(), 50);
}

function closeSidebar() {
  dom.sidebar.classList.remove('open');
  dom.sidebarOverlay.classList.remove('active');
  dom.sidebarOverlay.setAttribute('aria-hidden', 'true');
  dom.hamburgerBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setTimeout(() => { dom.sidebarOverlay.style.display = ''; }, 300);
}

/* ══════════════════════════════════════
   HELPERS
══════════════════════════════════════ */

function setActiveNav(id) {
  document.querySelectorAll('.nav-item').forEach(b => {
    b.classList.remove('active');
    b.removeAttribute('aria-current');
  });
  const target = $(id);
  if (target) {
    target.classList.add('active');
    target.setAttribute('aria-current', 'page');
  }
}

function scrollToSection(sel, offset = 96) {
  const el = $$(sel);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ══════════════════════════════════════
   13. EVENT LISTENERS
══════════════════════════════════════ */

// — Audio —
dom.audioPlayer.addEventListener('timeupdate', updateProgress);
dom.audioPlayer.addEventListener('ended', nextTrack);
dom.audioPlayer.addEventListener('play',  () => { state.isPlaying = true;  updatePlayPauseUI(); });
dom.audioPlayer.addEventListener('pause', () => { state.isPlaying = false; updatePlayPauseUI(); });
dom.audioPlayer.addEventListener('error', () => {
  // Audio failed to load — attempt synthesized fallback
  const album = albums[state.currentAlbumIndex];
  const song = album.songs[state.currentTrackIndex];
  song.audio = null; // disable real URL so getAudioUrl generates
  playTrack(state.currentTrackIndex, state.currentAlbumIndex);
});

// — Playback controls —
dom.playPauseBtn.addEventListener('click', () => {
  haptic();
  if (!dom.audioPlayer.src || dom.audioPlayer.src === window.location.href) {
    playTrack(state.currentTrackIndex, state.currentAlbumIndex);
    return;
  }
  if (dom.audioPlayer.paused) {
    dom.audioPlayer.play().catch(() => {});
    state.isPlaying = true;
  } else {
    dom.audioPlayer.pause();
    state.isPlaying = false;
  }
  updatePlayPauseUI();
});

dom.nextBtn.addEventListener('click', () => { haptic(); nextTrack(); });
dom.prevBtn.addEventListener('click', () => { haptic(); previousTrack(); });

// — Progress —
dom.progress.addEventListener('input', () => {
  seekTrack();
  dom.progressFill.style.width = `${dom.progress.value}%`;
});

// — Volume —
dom.volume.addEventListener('input', () => {
  dom.audioPlayer.volume = Number(dom.volume.value);
  state.isMuted = Number(dom.volume.value) === 0;
  dom.volIconUp.style.display   = state.isMuted ? 'none'  : 'block';
  dom.volIconMute.style.display = state.isMuted ? 'block' : 'none';
  syncVolumeFill();
});

dom.volBtn.addEventListener('click', toggleMute);

// — Hero buttons —
dom.playAlbumBtn.addEventListener('click',   () => { haptic(); playTrack(0, state.currentAlbumIndex); });
dom.playCurrentBtn.addEventListener('click', () => { haptic(); playTrack(state.currentTrackIndex, state.currentAlbumIndex); });
dom.shuffleBtn.addEventListener('click',     () => { haptic(); shuffleTrack(); });

// — Cover art click = play —
dom.albumHero.addEventListener('click', () => {
  haptic();
  playTrack(state.currentTrackIndex, state.currentAlbumIndex);
});

// — Like buttons —
const likeHandler = () => {
  haptic([5, 5]);
  toggleLike(state.currentAlbumIndex, state.currentTrackIndex);
};
dom.footerLikeBtn.addEventListener('click', likeHandler);
dom.npLikeBtn.addEventListener('click', likeHandler);

// — Theme —
dom.themeBtn.addEventListener('click', () => { haptic([4]); toggleTheme(); });

// — Search —
dom.searchInput.addEventListener('input', handleSearch);
dom.searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && state.searchQuery) {
    scrollToSection('.album-detail', 96);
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

// — Queue —
dom.clearQueueBtn.addEventListener('click', clearQueue);

// — Sidebar —
dom.hamburgerBtn.addEventListener('click', openSidebar);
dom.sidebarClose.addEventListener('click', closeSidebar);
dom.sidebarOverlay.addEventListener('click', closeSidebar);

// Close sidebar with Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && dom.sidebar.classList.contains('open')) {
    closeSidebar();
    dom.hamburgerBtn.focus();
  }
});

// — Nav items —
$('navHome')?.addEventListener('click', () => {
  setActiveNav('navHome');
  state.searchQuery = '';
  dom.searchInput.value = '';
  dom.searchClear.classList.remove('visible');
  renderAlbumDetail();
  renderSongs();
  renderAlbumGrid();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeSidebar();
});

$('navSearch')?.addEventListener('click', () => {
  setActiveNav('navSearch');
  closeSidebar();
  setTimeout(() => {
    dom.searchInput.focus();
    dom.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
});

$('navLiked')?.addEventListener('click', () => {
  setActiveNav('navLiked');
  showLikedSongs();
  closeSidebar();
});

$('navShuffle')?.addEventListener('click', () => {
  haptic();
  shuffleTrack();
  closeSidebar();
  setActiveNav('navShuffle');
  setTimeout(() => setActiveNav('navHome'), 700);
});

// — Keyboard shortcuts (global) —
document.addEventListener('keydown', e => {
  // Don't fire when typing
  if (e.target.tagName === 'INPUT') return;

  switch (e.key) {
    case ' ':
      e.preventDefault();
      dom.playPauseBtn.click();
      break;
    case 'ArrowRight':
      if (e.altKey) { e.preventDefault(); nextTrack(); }
      break;
    case 'ArrowLeft':
      if (e.altKey) { e.preventDefault(); previousTrack(); }
      break;
    case 'ArrowUp':
      if (e.altKey) {
        e.preventDefault();
        dom.volume.value = Math.min(1, +dom.volume.value + 0.05);
        dom.audioPlayer.volume = +dom.volume.value;
        syncVolumeFill();
      }
      break;
    case 'ArrowDown':
      if (e.altKey) {
        e.preventDefault();
        dom.volume.value = Math.max(0, +dom.volume.value - 0.05);
        dom.audioPlayer.volume = +dom.volume.value;
        syncVolumeFill();
      }
      break;
    case 'f':
    case 'F':
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); dom.searchInput.focus(); }
      break;
  }
});

// — Media Session API —
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play',         () => dom.playPauseBtn.click());
  navigator.mediaSession.setActionHandler('pause',        () => dom.playPauseBtn.click());
  navigator.mediaSession.setActionHandler('nexttrack',    nextTrack);
  navigator.mediaSession.setActionHandler('previoustrack', previousTrack);

  dom.audioPlayer.addEventListener('play', () => {
    const album = albums[state.currentAlbumIndex];
    const song = album.songs[state.currentTrackIndex];
    navigator.mediaSession.metadata = new MediaMetadata({
      title:  song.title,
      artist: album.artist,
      album:  album.title,
      artwork: album.coverUrl ? [{ src: album.coverUrl, sizes: '512x512', type: 'image/jpeg' }] : []
    });
    navigator.mediaSession.playbackState = 'playing';
  });

  dom.audioPlayer.addEventListener('pause', () => {
    navigator.mediaSession.playbackState = 'paused';
  });
}

/* ══════════════════════════════════════
   14. INIT
══════════════════════════════════════ */

function init() {
  loadTheme();
  syncVolumeFill();
  renderAlbumGrid();
  renderAlbumDetail();
  renderSongs();
  renderQueue();
  renderSidebarAlbums();
  updateLikedBadge();

  // Set initial accessibility labels
  dom.themeBtn.setAttribute('aria-label', state.isDark ? 'Switch to light theme' : 'Switch to dark theme');
  dom.hamburgerBtn.setAttribute('aria-expanded', 'false');

  // Intersection observer for animate-on-scroll (performance-safe)
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'none';
        }
      }),
      { threshold: 0.1 }
    );

    document.querySelectorAll('.panel').forEach(panel => {
      panel.style.opacity = '0';
      panel.style.transform = 'translateY(8px)';
      panel.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      observer.observe(panel);
    });
  }
}

init();