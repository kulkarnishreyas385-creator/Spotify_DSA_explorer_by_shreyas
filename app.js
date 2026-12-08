/**
 * ============================================================================
 * SPOTIFY DATA STRUCTURES EXPLORER - APP CONTROLLER
 * Vanilla JavaScript (ES6+) Application Logic & UI Visualizer
 * 
 * S.Y. B.Tech Computer Engineering - Activity 3
 * Zeal College of Engineering and Research, Pune
 * ============================================================================
 */

// ============================================================================
// AUDIO SYNTHESIZER (Web Audio API)
// ============================================================================
class SoundEffects {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
  }

  playTrackSound() {
    if (this.muted) return;
    this._init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;

      // Soft harmonic 2-tone chord (C5 -> G5)
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';

      osc1.frequency.setValueAtTime(523.25, now); // C5
      osc2.frequency.setValueAtTime(783.99, now); // G5

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.45);
      osc2.stop(now + 0.45);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  playSkipSound() {
    if (this.muted) return;
    this._init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.15); // C6

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  }

  playBoostSound() {
    if (this.muted) return;
    this._init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      [587.33, 739.99, 880.00].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0.05, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.2);
      });
    } catch (e) {}
  }

  playAlertSound() {
    if (this.muted) return;
    this._init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1174.66, now + 0.08);

      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {}
  }

  playClickSound() {
    if (this.muted) return;
    this._init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.04);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {}
  }
}

const sounds = new SoundEffects();

// ============================================================================
// GLOBAL STATE & STATIC SONG CATALOG (FROM assets/songs)
// ============================================================================

const DEFAULT_COVER_PATH = 'assets/covers/default-cover.svg';

/**
 * Static song catalog generated from actual MP3 files in assets/songs/
 * using relative paths compatible with local serving and Vercel deployment.
 */
const SONG_CATALOG = [
  {
    id: 'song_kesariya',
    catalogId: 'song_kesariya',
    title: 'Kesariya',
    artist: 'Arijit Singh',
    album: 'Brahmāstra',
    category: 'Bollywood Romantic',
    duration: '04:28',
    durationSeconds: 268,
    score: 0.96,
    src: 'assets/songs/Kesariya - PagaliWorld.mp3',
    cover: 'assets/covers/kesariya.jpg'
  },
  {
    id: 'song_apna_bana_le',
    catalogId: 'song_apna_bana_le',
    title: 'Apna Bana Le',
    artist: 'Arijit Singh, Sachin-Jigar',
    album: 'Bhediya',
    category: 'Bollywood Soul',
    duration: '04:21',
    durationSeconds: 261,
    score: 0.92,
    src: 'assets/songs/Apna Bana Le - Bhediya (128 kbps).mp3',
    cover: DEFAULT_COVER_PATH
  },
  {
    id: 'song_ilahi',
    catalogId: 'song_ilahi',
    title: 'Ilahi',
    artist: 'Pritam, Arijit Singh',
    album: 'Yeh Jawaani Hai Deewani',
    category: 'Feel Good Indie',
    duration: '03:49',
    durationSeconds: 229,
    score: 0.89,
    src: 'assets/songs/Ilahi Yeh Jawaani Hai Deewani 128 Kbps.mp3',
    cover: 'assets/covers/ilahi.jpg'
  },
  {
    id: 'song_for_a_reason',
    catalogId: 'song_for_a_reason',
    title: 'For A Reason',
    artist: 'Karan Aujla',
    album: 'P-POP CULTURE',
    category: 'Punjabi Pop',
    duration: '03:00',
    durationSeconds: 180,
    score: 0.86,
    src: 'assets/songs/For A Reason - Karan Aujla.mp3',
    cover: 'assets/covers/for-a-reason.png'
  },
  {
    id: 'song_softly',
    catalogId: 'song_softly',
    title: 'Softly',
    artist: 'Karan Aujla, Ikky',
    album: 'Making Memories',
    category: 'Punjabi',
    duration: '02:35',
    durationSeconds: 155,
    score: 0.82,
    src: 'assets/songs/Softly Making Memories 128 Kbps.mp3',
    cover: 'assets/covers/softly.jpg'
  },
  {
    id: 'song_swaye_shri_ramprabhu',
    catalogId: 'song_swaye_shri_ramprabhu',
    title: 'Swaye Shri Ramprabhu Aikati',
    artist: 'Sudhir Phadke',
    album: 'Swaye Shri Ramprabhu Aikati',
    category: 'Marathi Devotional',
    duration: '10:54',
    durationSeconds: 654,
    score: 0.78,
    src: 'assets/songs/Swaye Shri Ramprabhu Aikati.mp3',
    cover: 'assets/covers/swaye-shri-ramprabhu-aikati.jpg'
  }
];

function createTrackFromCatalog(song, prefix = '') {
  return {
    ...song,
    id: prefix ? `${prefix}_${song.catalogId}` : song.id
  };
}

function resolveCatalogSong(title, catalogId = '') {
  if (catalogId) {
    const byId = SONG_CATALOG.find(s => s.catalogId === catalogId);
    if (byId) return byId;
  }
  const normalized = (title || '').trim().toLowerCase();
  if (!normalized) return null;
  return SONG_CATALOG.find(s =>
    s.title.toLowerCase() === normalized ||
    s.title.toLowerCase().includes(normalized) ||
    normalized.includes(s.title.toLowerCase())
  ) || null;
}

// Preloaded Tracks for MaxHeap (All real playable catalog tracks)
const INITIAL_HEAP_TRACKS = SONG_CATALOG.map(song => createTrackFromCatalog(song));

// Preloaded Initial Tracks for Playback Queue (Doubly Linked List)
const INITIAL_QUEUE_TRACKS = [
  createTrackFromCatalog(SONG_CATALOG[0], 'q'),
  createTrackFromCatalog(SONG_CATALOG[1], 'q'),
  createTrackFromCatalog(SONG_CATALOG[2], 'q'),
  createTrackFromCatalog(SONG_CATALOG[3], 'q')
];

// Preloaded Initial Tracks for Playlist Editor (Undo/Redo Stack)
const INITIAL_PLAYLIST_TRACKS = [
  createTrackFromCatalog(SONG_CATALOG[4], 'p'),
  createTrackFromCatalog(SONG_CATALOG[5], 'p'),
  createTrackFromCatalog(SONG_CATALOG[0], 'p'),
  createTrackFromCatalog(SONG_CATALOG[2], 'p')
];

// Instantiate Data Structures
let socialGraph = new DirectedGraph();
let homeFeedHeap = new MaxHeap();
let playQueueDLL = new DoublyLinkedList();
let alertQueue = new FIFOQueue();
let playlistEditor = new PlaylistManager(INITIAL_PLAYLIST_TRACKS);

// HTML5 Audio Player Engine State
const audioPlayer = new Audio();
audioPlayer.preload = 'metadata';
audioPlayer.volume = 0.75;

let isPlaying = false;
let shuffleMode = false;
let repeatMode = 'off'; // 'off' | 'all' | 'one'
let isSeeking = false;
let lastVolumeBeforeMute = 0.75;
let loadedTrackSrc = null;
let playbackErrorMsg = '';
const shufflePlayedNodeIds = new Set();

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initSocialGraphData();
  initHomeFeedHeapData();
  initPlayQueueData();
  initNotificationQueueData();

  populateCatalogPickers();
  setupNavigationTabs();
  setupEventListeners();
  setupAudioPlayerListeners();
  setupKeyboardShortcuts();

  // Render initial visualizers
  renderSocialGraphUI();
  renderHomeFeedUI();
  renderPlayQueueUI();
  renderAlertQueueUI();
  renderPlaylistUI();

  // Load initial current track metadata without forcing autoplay
  if (playQueueDLL.current && playQueueDLL.current.track) {
    loadTrack(playQueueDLL.current.track, false);
  }
  updatePlayerControlsUI();
  updateVolumeUI();
});

// ----------------------------------------------------------------------------
// 1. Social Graph Setup & Event Handling
// ----------------------------------------------------------------------------
function initSocialGraphData() {
  const users = [
    { id: 'Shreyas', type: 'user', subtitle: 'Computer Eng. Listener' },
    { id: 'Arijit Singh', type: 'artist', subtitle: 'Verified Artist (100M+ Monthly)' },
    { id: 'Pritam', type: 'artist', subtitle: 'Composer & Producer' },
    { id: 'Anuv Jain', type: 'artist', subtitle: 'Indie Singer-Songwriter' },
    { id: 'Rohan', type: 'user', subtitle: 'ZCOER Listener' },
    { id: 'Sarvesh', type: 'user', subtitle: 'ZCOER Listener' },
    { id: 'Atharv', type: 'user', subtitle: 'ZCOER Listener' }
  ];

  users.forEach(u => socialGraph.addVertex(u.id, u.type, u.subtitle));

  // Preload directed edges
  socialGraph.follow('Shreyas', 'Arijit Singh');
  socialGraph.follow('Shreyas', 'Pritam');
  socialGraph.follow('Shreyas', 'Rohan');
  socialGraph.follow('Shreyas', 'Sarvesh');

  socialGraph.follow('Rohan', 'Arijit Singh');
  socialGraph.follow('Rohan', 'Anuv Jain');
  socialGraph.follow('Rohan', 'Shreyas');
  socialGraph.follow('Rohan', 'Atharv');

  socialGraph.follow('Sarvesh', 'Pritam');
  socialGraph.follow('Sarvesh', 'Anuv Jain');
  socialGraph.follow('Sarvesh', 'Shreyas');
  socialGraph.follow('Sarvesh', 'Atharv');

  socialGraph.follow('Atharv', 'Arijit Singh');
  socialGraph.follow('Atharv', 'Pritam');
  socialGraph.follow('Atharv', 'Rohan');

  socialGraph.follow('Arijit Singh', 'Pritam');
  socialGraph.follow('Pritam', 'Arijit Singh');
  socialGraph.follow('Anuv Jain', 'Arijit Singh');
}

function renderSocialGraphUI() {
  const userASelect = document.getElementById('graph-user-a');
  const userBSelect = document.getElementById('graph-user-b');
  const activeFocusSelect = document.getElementById('graph-focus-user');

  const vertices = socialGraph.getVertices();

  // Populate Dropdowns while preserving selection
  [userASelect, userBSelect, activeFocusSelect].forEach(sel => {
    if (!sel) return;
    const currentVal = sel.value;
    sel.innerHTML = '';
    vertices.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      sel.appendChild(opt);
    });
    if (currentVal && vertices.includes(currentVal)) {
      sel.value = currentVal;
    }
  });

  if (!userASelect.value && vertices.length > 0) userASelect.value = 'Shreyas';
  if (!userBSelect.value && vertices.length > 1) userBSelect.value = 'Rohan';
  if (!activeFocusSelect.value && vertices.length > 0) activeFocusSelect.value = 'Shreyas';

  // Render Visual Inspector for focused user
  const focusedUser = activeFocusSelect.value || 'Shreyas';
  const followingList = socialGraph.getFollowingList(focusedUser);
  const followersList = socialGraph.getFollowersList(focusedUser);

  // Check mutuals between User A and User B
  const userA = userASelect.value;
  const userB = userBSelect.value;
  const mutualResult = socialGraph.getMutualFollowing(userA, userB);
  const mutualSet = new Set(mutualResult.mutual);

  // Render Inspector Nodes
  const inspectorContainer = document.getElementById('graph-inspector-container');
  if (inspectorContainer) {
    inspectorContainer.innerHTML = `
      <div class="inspector-card-section">
        <div class="user-focus-header">
          <div class="avatar" style="background:${socialGraph.meta.get(focusedUser)?.color || '#1DB954'}">
            ${focusedUser.charAt(0)}
          </div>
          <div>
            <div class="focus-title">${escapeHtml(focusedUser)}</div>
            <div class="focus-subtitle">${socialGraph.meta.get(focusedUser)?.subtitle || 'Network Node'}</div>
          </div>
          <span class="badge-role ${socialGraph.meta.get(focusedUser)?.type === 'artist' ? 'badge-artist' : 'badge-user'}">
            ${socialGraph.meta.get(focusedUser)?.type.toUpperCase()}
          </span>
        </div>

        <div class="graph-counts-row">
          <div class="stat-box">
            <span class="stat-number">${followingList.length}</span>
            <span class="stat-label">Following (Outgoing: following[u])</span>
          </div>
          <div class="stat-box">
            <span class="stat-number">${followersList.length}</span>
            <span class="stat-label">Followers (Incoming: followers[u])</span>
          </div>
          <div class="stat-box">
            <span class="stat-number">${mutualResult.mutual.length}</span>
            <span class="stat-label">Mutual with ${escapeHtml(userB)}</span>
          </div>
        </div>

        <div class="graph-sets-split">
          <div class="set-column">
            <h4>Outgoing Edges: <code>following['${escapeHtml(focusedUser)}']</code></h4>
            <div class="node-tag-list">
              ${followingList.length > 0 ? followingList.map(name => `
                <div class="node-tag ${mutualSet.has(name) ? 'mutual-highlight' : ''}">
                  <span class="arrow-indicator">➔</span>
                  <span class="node-name">${escapeHtml(name)}</span>
                  ${mutualSet.has(name) ? '<span class="mutual-pill">Mutual</span>' : ''}
                </div>
              `).join('') : '<p class="empty-state">Not following anyone yet</p>'}
            </div>
          </div>

          <div class="set-column">
            <h4>Incoming Edges: <code>followers['${escapeHtml(focusedUser)}']</code></h4>
            <div class="node-tag-list">
              ${followersList.length > 0 ? followersList.map(name => `
                <div class="node-tag ${mutualSet.has(name) ? 'mutual-highlight' : ''}">
                  <span class="arrow-indicator">⬅</span>
                  <span class="node-name">${escapeHtml(name)}</span>
                  ${mutualSet.has(name) ? '<span class="mutual-pill">Mutual</span>' : ''}
                </div>
              `).join('') : '<p class="empty-state">No followers yet</p>'}
            </div>
          </div>
        </div>

        <div class="mutual-summary-bar">
          <strong>Mutual Intersection <code>(following[${escapeHtml(userA)}] ∩ following[${escapeHtml(userB)}])</code>:</strong>
          ${mutualResult.mutual.length > 0 
            ? mutualResult.mutual.map(m => `<span class="mutual-bubble">${escapeHtml(m)}</span>`).join('') 
            : '<span class="text-muted">None in common</span>'}
        </div>
      </div>
    `;
  }

  // Render friend suggestions
  const suggestionsBox = document.getElementById('graph-suggestions-box');
  if (suggestionsBox) {
    const sug = socialGraph.getFriendSuggestions(focusedUser, 2, 4);
    if (sug.suggestions.length > 0) {
      suggestionsBox.innerHTML = sug.suggestions.map(s => `
        <div class="suggestion-card">
          <div class="avatar small" style="background:${s.meta.color}">${s.userId.charAt(0)}</div>
          <div class="sug-info">
            <div class="sug-name">${escapeHtml(s.userId)} <span class="badge-role small">${s.meta.type}</span></div>
            <div class="sug-meta">${s.score} mutual friend bridge(s): ${s.bridges.map(b => escapeHtml(b)).join(', ')}</div>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="handleQuickFollow('${escapeHtml(focusedUser)}', '${escapeHtml(s.userId)}')">+ Follow</button>
        </div>
      `).join('');
    } else {
      suggestionsBox.innerHTML = '<p class="text-muted text-sm">No new suggestions at depth 2 (All network reachable friends already followed).</p>';
    }
  }
}

// ----------------------------------------------------------------------------
// 2. Max-Heap Home Feed Setup & Rendering
// ----------------------------------------------------------------------------
function initHomeFeedHeapData() {
  homeFeedHeap.buildHeap(INITIAL_HEAP_TRACKS);
}

function renderHomeFeedUI() {
  const heapArray = homeFeedHeap.toArray();

  // Left Panel: Candidate feed list
  const feedListContainer = document.getElementById('heap-candidates-list');
  if (feedListContainer) {
    feedListContainer.innerHTML = heapArray.map(item => `
      <div class="track-row ${item.isRoot ? 'root-highlight' : ''}" data-id="${escapeHtml(item.id)}">
        <div class="track-index">
          ${item.isRoot ? '<span class="root-crown" title="Max-Heap Root (Highest Priority)">👑 ROOT</span>' : `#${item.index}`}
        </div>
        <img class="track-cover-thumb" src="${escapeHtml(item.cover || DEFAULT_COVER_PATH)}" alt="${escapeHtml(item.title)}" onerror="this.onerror=null;this.src='${DEFAULT_COVER_PATH}'">
        <div class="track-info">
          <div class="track-title">
            ${escapeHtml(item.title)}
            ${!item.src ? '<span class="badge-no-audio" title="Metadata only - no local MP3 attached">No MP3</span>' : ''}
          </div>
          <div class="track-artist">${escapeHtml(item.artist)} • <span class="track-genre">${escapeHtml(item.category || 'Track')}</span> • ${escapeHtml(item.duration || '00:00')}</div>
        </div>
        <div class="track-score-box">
          <span class="score-pill ${item.isRoot ? 'score-root' : ''}">${item.score.toFixed(2)}</span>
        </div>
        <div class="track-actions">
          <button class="btn-play-track" onclick="handlePlayFeedTrack('${escapeHtml(item.id)}')" title="Play Track & Sync Queue">▶ Play</button>
          <button class="btn-mini-action" onclick="handleQueueFromFeed('${escapeHtml(item.id)}')" title="Append to Play Queue (DLL O(1))">+ Queue</button>
          <button class="btn-mini-action" onclick="handleAddToPlaylistFromFeed('${escapeHtml(item.id)}')" title="Add to Playlist (UndoStack O(1))">+ Playlist</button>
          <button class="btn-boost" onclick="handleBoostTrack('${escapeHtml(item.id)}', 0.08)" title="Boost track affinity (+0.08) -> Triggers siftUp O(log n)">
            🔥 Boost (+0.08)
          </button>
          <button class="btn-decay" onclick="handleBoostTrack('${escapeHtml(item.id)}', -0.08)" title="Decay track affinity (-0.08) -> Triggers siftDown O(log n)">
            📉 -0.08
          </button>
        </div>
      </div>
    `).join('');
  }

  // Right Panel: Hierarchical Binary Tree Visualization
  const treeContainer = document.getElementById('heap-tree-inspector');
  if (treeContainer) {
    treeContainer.innerHTML = renderHeapTreeHTML(heapArray);
  }

  // Array layout inspector underneath
  const arrayContainer = document.getElementById('heap-array-inspector');
  if (arrayContainer) {
    arrayContainer.innerHTML = heapArray.map(item => `
      <div class="array-cell ${item.isRoot ? 'cell-root' : ''}" title="Index: ${item.index} | Parent: ${item.parentIndex ?? 'None'}">
        <span class="cell-idx">[${item.index}]</span>
        <span class="cell-title">${escapeHtml(item.title.length > 10 ? item.title.substring(0, 9) + '…' : item.title)}</span>
        <span class="cell-score">${item.score.toFixed(2)}</span>
      </div>
    `).join('');
  }

  // Update comparison telemetry box
  const metricsBox = document.getElementById('heap-metrics-card');
  if (metricsBox) {
    const topKRes = homeFeedHeap.getTopK(5);
    metricsBox.innerHTML = `
      <div class="metrics-grid">
        <div class="metric-item">
          <span class="metric-val text-green">${homeFeedHeap.size()}</span>
          <span class="metric-lbl">Total Candidates (n)</span>
        </div>
        <div class="metric-item">
          <span class="metric-val text-green">O(1)</span>
          <span class="metric-lbl">Peek Top Track</span>
        </div>
        <div class="metric-item">
          <span class="metric-val text-green">O(log n)</span>
          <span class="metric-lbl">Insert / Boost / Sift</span>
        </div>
        <div class="metric-item">
          <span class="metric-val text-green">O(n)</span>
          <span class="metric-lbl">Bottom-Up buildHeap</span>
        </div>
      </div>
      <div class="comparison-banner">
        <strong>⚡ Algorithmic Efficiency for Top-5 Extraction:</strong><br>
        • Max-Heap Extraction: <strong>${topKRes.heapComparisons} comparisons</strong> (O(n + K log n))<br>
        • Traditional Full Sort (Quick/Merge): <strong>~${topKRes.fullSortComparisons} comparisons</strong> (O(n log₂ n))<br>
        <span class="saving-tag">🚀 ${topKRes.savingsPct}% fewer CPU comparisons saved!</span>
      </div>
    `;
  }
}

/**
 * Builds an interactive visual binary tree layout for the Max-Heap.
 */
function renderHeapTreeHTML(heapArray) {
  if (heapArray.length === 0) return '<div class="empty-state">Heap is empty</div>';

  // Group by levels: level 0 has 1 (2^0), level 1 has 2 (2^1), level 2 has 4 (2^2), level 3 has 8
  const levels = [];
  let currentLevel = 0;
  let levelCount = 1;
  let idx = 0;

  while (idx < heapArray.length) {
    const levelNodes = heapArray.slice(idx, idx + levelCount);
    levels.push({ level: currentLevel, nodes: levelNodes });
    idx += levelCount;
    currentLevel++;
    levelCount *= 2;
  }

  return `
    <div class="binary-tree-container">
      ${levels.map((lvl, lIdx) => `
        <div class="tree-level level-${lIdx}">
          ${lvl.nodes.map(node => `
            <div class="tree-node ${node.isRoot ? 'node-root' : ''}" id="tree-node-${node.index}">
              <div class="tree-node-badge">${node.isRoot ? '👑 ROOT' : `i = ${node.index}`}</div>
              <div class="tree-node-title">${escapeHtml(node.title)}</div>
              <div class="tree-node-score">${node.score.toFixed(2)}</div>
              ${node.parentIndex !== null ? `<div class="tree-node-parent text-xs">P: [${node.parentIndex}]</div>` : ''}
            </div>
          `).join('')}
        </div>
      `).join('')}
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 3. Playback Queue (DLL) & Notifications (FIFO)
// ----------------------------------------------------------------------------
function initPlayQueueData() {
  INITIAL_QUEUE_TRACKS.forEach(t => playQueueDLL.append(t));
}

function initNotificationQueueData() {
  alertQueue.enqueue({
    title: 'New Release: Arijit Singh',
    body: 'Arijit Singh & Pritam "Kesariya" is trending #1 in your Max-Heap feed!',
    category: 'Release'
  });
  alertQueue.enqueue({
    title: 'Friend Listening Activity',
    body: 'Rohan started playing "Ilahi" from Yeh Jawaani Hai Deewani.',
    category: 'Social'
  });
  alertQueue.enqueue({
    title: 'Algorithmic Mix Updated',
    body: 'Your Daily Max-Heap feed re-ranked with 6 local MP3 tracks.',
    category: 'System'
  });
}

function renderPlayQueueUI() {
  const dllArray = playQueueDLL.toArray();
  const current = playQueueDLL.current;

  // Now Playing Bar details
  const nowTitle = document.getElementById('now-playing-title');
  const nowArtist = document.getElementById('now-playing-artist');
  const nowCover = document.getElementById('now-playing-cover');
  const nowStatus = document.getElementById('now-playing-status');

  if (nowTitle && nowArtist) {
    if (current && current.track) {
      nowTitle.textContent = current.track.title;
      nowArtist.textContent = current.track.album
        ? `${current.track.artist} • ${current.track.album}`
        : current.track.artist;
      if (nowCover) {
        nowCover.src = current.track.cover || DEFAULT_COVER_PATH;
        nowCover.alt = `${current.track.title} cover`;
        nowCover.onerror = () => { nowCover.onerror = null; nowCover.src = DEFAULT_COVER_PATH; };
      }
    } else {
      nowTitle.textContent = 'Queue Empty';
      nowArtist.textContent = 'Add tracks to play';
      if (nowCover) {
        nowCover.src = DEFAULT_COVER_PATH;
        nowCover.alt = 'Default cover';
      }
    }
  }
  if (nowStatus) {
    nowStatus.textContent = playbackErrorMsg || '';
  }

  // Left Panel: Interactive Queue Table
  const queueList = document.getElementById('queue-track-list');
  if (queueList) {
    if (dllArray.length === 0) {
      queueList.innerHTML = '<div class="empty-state">Playback queue is empty! Add a song below or from the Home Feed.</div>';
    } else {
      queueList.innerHTML = dllArray.map(item => `
        <div class="dll-queue-row ${item.isCurrent ? 'row-current' : ''}">
          <div class="status-indicator">
            ${item.isCurrent
              ? `<span class="playing-bars ${isPlaying ? '' : 'paused'}"><span></span><span></span><span></span></span>`
              : `<span class="text-muted">${item.index + 1}</span>`}
          </div>
          <img class="track-cover-thumb" src="${escapeHtml(item.track.cover || DEFAULT_COVER_PATH)}" alt="${escapeHtml(item.track.title)}" onerror="this.onerror=null;this.src='${DEFAULT_COVER_PATH}'">
          <div class="dll-track-meta">
            <div class="dll-title">
              ${escapeHtml(item.track.title)}
              ${!item.track.src ? '<span class="badge-no-audio">No MP3</span>' : ''}
            </div>
            <div class="dll-artist">${escapeHtml(item.track.artist)} • ${escapeHtml(item.track.duration || '00:00')}</div>
          </div>
          <div class="dll-pointers-badges">
            ${item.isHead ? '<span class="pointer-badge badge-head">HEAD</span>' : ''}
            ${item.isCurrent ? '<span class="pointer-badge badge-curr">CURRENT</span>' : ''}
            ${item.isTail ? '<span class="pointer-badge badge-tail">TAIL</span>' : ''}
          </div>
          <div class="dll-row-actions">
            <button class="btn-icon" onclick="handleSetCurrentNode('${escapeHtml(item.node.id)}')" title="Play Now O(1)">▶</button>
            <button class="btn-icon text-danger" onclick="handleRemoveNode('${escapeHtml(item.node.id)}')" title="Remove Node O(1)">✕</button>
          </div>
        </div>
      `).join('');
    }
  }

  // Right Panel: Horizontal Node Pointer Diagram
  const diagramContainer = document.getElementById('dll-diagram-inspector');
  if (diagramContainer) {
    diagramContainer.innerHTML = `
      <div class="dll-diagram-wrapper">
        <div class="null-terminal">NULL</div>
        ${dllArray.map((item, idx) => `
          <div class="dll-link-arrow">⇄</div>
          <div class="dll-node-box ${item.isCurrent ? 'node-box-current' : ''}" id="dll-box-${item.node.id}">
            <div class="node-header">
              <span class="node-id">Node [${idx}]</span>
              <div class="node-badges">
                ${item.isHead ? '<span class="badge-tag head">HEAD</span>' : ''}
                ${item.isCurrent ? '<span class="badge-tag curr">PLAYING</span>' : ''}
                ${item.isTail ? '<span class="badge-tag tail">TAIL</span>' : ''}
              </div>
            </div>
            <div class="node-body">
              <strong>${escapeHtml(item.track.title)}</strong>
              <div class="node-sub">${escapeHtml(item.track.artist)}</div>
            </div>
            <div class="node-pointers-footer">
              <span class="ptr prev">prev: ${item.hasPrev ? `[${idx - 1}]` : 'NULL'}</span>
              <span class="ptr next">next: ${item.hasNext ? `[${idx + 1}]` : 'NULL'}</span>
            </div>
          </div>
        `).join('')}
        <div class="dll-link-arrow">⇄</div>
        <div class="null-terminal">NULL</div>
      </div>
    `;
  }
}

function renderAlertQueueUI() {
  const queueArray = alertQueue.toArray();
  const unreadBadge = document.getElementById('notif-unread-count');
  if (unreadBadge) {
    unreadBadge.textContent = alertQueue.unreadCount;
    unreadBadge.style.display = alertQueue.unreadCount > 0 ? 'inline-block' : 'none';
  }

  // Linear Queue Diagram
  const queueDiagram = document.getElementById('fifo-diagram-inspector');
  if (queueDiagram) {
    if (queueArray.length === 0) {
      queueDiagram.innerHTML = '<div class="empty-state">Notification Queue is empty (front = null, rear = null)</div>';
    } else {
      queueDiagram.innerHTML = `
        <div class="fifo-diagram-wrapper">
          <div class="pointer-marker front-marker">
            <span class="arrow-down">▼</span>
            <strong>FRONT (Dequeue O(1))</strong>
          </div>
          <div class="fifo-nodes-row">
            ${queueArray.map(item => `
              <div class="fifo-node-card ${item.isFront ? 'fifo-front' : ''} ${item.isRear ? 'fifo-rear' : ''}">
                <div class="fifo-category">${item.data.category}</div>
                <div class="fifo-title">${escapeHtml(item.data.title)}</div>
                <div class="fifo-time">${item.data.timestamp}</div>
              </div>
            `).join('<div class="fifo-link">➔</div>')}
          </div>
          <div class="pointer-marker rear-marker">
            <span class="arrow-up">▲</span>
            <strong>REAR (Enqueue O(1))</strong>
          </div>
        </div>
      `;
    }
  }

  // Inbox Modal list
  const inboxList = document.getElementById('inbox-message-list');
  if (inboxList) {
    if (queueArray.length === 0) {
      inboxList.innerHTML = '<p class="text-muted text-center py-4">No alerts currently pending in queue.</p>';
    } else {
      inboxList.innerHTML = queueArray.map(item => `
        <div class="inbox-alert-item ${item.isFront ? 'oldest-item' : ''}">
          <div class="alert-badge">${item.data.category}</div>
          <div class="alert-content">
            <h4>${escapeHtml(item.data.title)}</h4>
            <p>${escapeHtml(item.data.body)}</p>
            <span class="text-xs text-muted">Received at: ${item.data.timestamp}</span>
          </div>
          ${item.isFront ? '<span class="badge-front">Next to Dequeue</span>' : ''}
        </div>
      `).join('');
    }
  }
}

// ----------------------------------------------------------------------------
// 4. Playlist Editor (Undo/Redo Stack)
// ----------------------------------------------------------------------------
function renderPlaylistUI() {
  const tracks = playlistEditor.getTracks();
  const undoArray = playlistEditor.undoStack.toArray();
  const redoArray = playlistEditor.redoStack.toArray();

  // Update Undo/Redo button disabled states
  const btnUndo = document.getElementById('btn-undo');
  const btnRedo = document.getElementById('btn-redo');
  if (btnUndo) btnUndo.disabled = playlistEditor.undoStack.isEmpty();
  if (btnRedo) btnRedo.disabled = playlistEditor.redoStack.isEmpty();

  // Render Playlist Table
  const playlistContainer = document.getElementById('playlist-tracks-body');
  if (playlistContainer) {
    if (tracks.length === 0) {
      playlistContainer.innerHTML = '<div class="empty-state">Playlist is empty! Add a song below.</div>';
    } else {
      playlistContainer.innerHTML = tracks.map((track, idx) => `
        <div class="playlist-row" data-index="${idx}">
          <div class="pl-col-idx">${idx + 1}</div>
          <img class="track-cover-thumb" src="${escapeHtml(track.cover || DEFAULT_COVER_PATH)}" alt="${escapeHtml(track.title)}" onerror="this.onerror=null;this.src='${DEFAULT_COVER_PATH}'">
          <div class="pl-col-info">
            <div class="pl-title">
              ${escapeHtml(track.title)}
              ${!track.src ? '<span class="badge-no-audio">No MP3</span>' : ''}
            </div>
            <div class="pl-artist">${escapeHtml(track.artist)} • ${escapeHtml(track.duration || '00:00')}</div>
          </div>
          <div class="pl-col-actions">
            <button class="btn-play-track" onclick="handlePlayPlaylistTrack(${idx})" title="Play from Playlist & Sync Queue">▶ Play</button>
            <button class="btn-icon" onclick="handleMoveTrack(${idx}, ${idx - 1})" ${idx === 0 ? 'disabled' : ''} title="Move Up">▲</button>
            <button class="btn-icon" onclick="handleMoveTrack(${idx}, ${idx + 1})" ${idx === tracks.length - 1 ? 'disabled' : ''} title="Move Down">▼</button>
            <button class="btn-icon text-danger" onclick="handleRemovePlaylistTrack(${idx})" title="Remove Track">✕</button>
          </div>
        </div>
      `).join('');
    }
  }

  // Render Undo Stack Visualizer
  const undoContainer = document.getElementById('undo-stack-inspector');
  if (undoContainer) {
    const depth = playlistEditor.undoStack.size();
    document.getElementById('undo-depth-label').textContent = `Depth: ${depth} / 50`;

    if (depth === 0) {
      undoContainer.innerHTML = '<div class="stack-empty-slot">EMPTY STACK<br><span class="text-xs">No rollback states</span></div>';
    } else {
      undoContainer.innerHTML = `
        <div class="stack-column-body">
          ${undoArray.map(item => `
            <div class="stack-command-frame ${item.isTop ? 'frame-top' : ''}">
              <div class="frame-header">
                ${item.isTop ? '<span class="top-pointer-badge">👈 TOP POINTER</span>' : `<span class="slot-idx">#${item.stackIndex}</span>`}
                <span class="cmd-type type-${item.command.type}">${item.command.type}</span>
              </div>
              <div class="cmd-desc">${escapeHtml(item.command.description || item.command.type)}</div>
              <div class="cmd-time">${item.command.timestamp}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // Render Redo Stack Visualizer
  const redoContainer = document.getElementById('redo-stack-inspector');
  if (redoContainer) {
    const depth = playlistEditor.redoStack.size();
    document.getElementById('redo-depth-label').textContent = `Depth: ${depth} / 50`;

    if (depth === 0) {
      redoContainer.innerHTML = '<div class="stack-empty-slot">EMPTY STACK<br><span class="text-xs">No redoable states</span></div>';
    } else {
      redoContainer.innerHTML = `
        <div class="stack-column-body">
          ${redoArray.map(item => `
            <div class="stack-command-frame ${item.isTop ? 'frame-top-redo' : ''}">
              <div class="frame-header">
                ${item.isTop ? '<span class="top-pointer-badge redo">👈 TOP POINTER</span>' : `<span class="slot-idx">#${item.stackIndex}</span>`}
                <span class="cmd-type type-${item.command.type}">${item.command.type}</span>
              </div>
              <div class="cmd-desc">${escapeHtml(item.command.description || item.command.type)}</div>
              <div class="cmd-time">${item.command.timestamp}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }
}

// ============================================================================
// UI EVENT LISTENERS & ACTION HANDLERS
// ============================================================================
function setupNavigationTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.workspace-view');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sounds.playClickSound();
      tabs.forEach(t => t.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.dataset.target;
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add('active');
      }

      // Re-trigger layout renders if needed
      if (targetId === 'tab-graph') renderSocialGraphUI();
      if (targetId === 'tab-feed') renderHomeFeedUI();
      if (targetId === 'tab-queue') { renderPlayQueueUI(); renderAlertQueueUI(); }
      if (targetId === 'tab-playlist') renderPlaylistUI();
    });
  });
}

function setupEventListeners() {
  // Audio toggle
  const soundToggle = document.getElementById('sound-toggle');
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      sounds.muted = !sounds.muted;
      soundToggle.textContent = sounds.muted ? '🔇 Sound: Off' : '🔊 Sound: On';
      soundToggle.classList.toggle('muted', sounds.muted);
    });
  }

  // --- Graph Controls ---
  const btnFollow = document.getElementById('btn-graph-follow');
  if (btnFollow) {
    btnFollow.addEventListener('click', () => {
      const u = document.getElementById('graph-user-a').value;
      const v = document.getElementById('graph-user-b').value;
      const res = socialGraph.follow(u, v);
      sounds.playBoostSound();
      logOperation('graph', 'FOLLOW_EDGE (u -> v)', res.steps, res.message);
      renderSocialGraphUI();
    });
  }

  const btnUnfollow = document.getElementById('btn-graph-unfollow');
  if (btnUnfollow) {
    btnUnfollow.addEventListener('click', () => {
      const u = document.getElementById('graph-user-a').value;
      const v = document.getElementById('graph-user-b').value;
      const res = socialGraph.unfollow(u, v);
      sounds.playClickSound();
      logOperation('graph', 'UNFOLLOW_EDGE (u -> v)', res.steps, res.message);
      renderSocialGraphUI();
    });
  }

  const btnCheckFollow = document.getElementById('btn-graph-check');
  if (btnCheckFollow) {
    btnCheckFollow.addEventListener('click', () => {
      const u = document.getElementById('graph-user-a').value;
      const v = document.getElementById('graph-user-b').value;
      const res = socialGraph.doesFollow(u, v);
      sounds.playClickSound();
      logOperation('graph', 'DOES_FOLLOW (O(1) Hash Lookup)', res.steps, res.message);
      alertModal('Instant Follow Check', res.message, res.result ? 'success' : 'info');
    });
  }

  const btnMutual = document.getElementById('btn-graph-mutual');
  if (btnMutual) {
    btnMutual.addEventListener('click', () => {
      const u = document.getElementById('graph-user-a').value;
      const v = document.getElementById('graph-user-b').value;
      const res = socialGraph.getMutualFollowing(u, v);
      sounds.playClickSound();
      logOperation('graph', `MUTUAL_INTERSECTION (O(min(dA, dB)))`, res.steps, res.message);
      renderSocialGraphUI();
    });
  }

  const activeFocusSelect = document.getElementById('graph-focus-user');
  if (activeFocusSelect) {
    activeFocusSelect.addEventListener('change', () => {
      renderSocialGraphUI();
    });
  }

  const addVertexForm = document.getElementById('form-add-vertex');
  if (addVertexForm) {
    addVertexForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('input-vertex-name');
      const type = document.getElementById('select-vertex-type').value;
      const name = input.value.trim();
      if (name) {
        const res = socialGraph.addVertex(name, type, type === 'artist' ? 'Verified Artist' : 'Listener');
        input.value = '';
        sounds.playClickSound();
        logOperation('graph', 'ADD_VERTEX (O(1))', res.steps, res.message);
        renderSocialGraphUI();
      }
    });
  }

  // --- Home Feed (Max-Heap) Controls ---
  const btnExtractTopK = document.getElementById('btn-extract-topk');
  if (btnExtractTopK) {
    btnExtractTopK.addEventListener('click', () => {
      const k = parseInt(document.getElementById('select-topk-count').value, 10) || 3;
      const res = homeFeedHeap.getTopK(k);
      sounds.playBoostSound();
      logOperation('feed', `GET_TOP_${k}_FEED (O(K log n))`, res.heapComparisons, 
        `Extracted Top ${k} feed using ${res.heapComparisons} comparisons vs ${res.fullSortComparisons} for full sorting (${res.savingsPct}% faster).`
      );
      
      const modalContent = `
        <div class="topk-results-list">
          ${res.topK.map((track, i) => `
            <div class="topk-item">
              <span class="rank">#${i + 1}</span>
              <img class="track-cover-thumb" src="${escapeHtml(track.cover || DEFAULT_COVER_PATH)}" alt="${escapeHtml(track.title)}" onerror="this.onerror=null;this.src='${DEFAULT_COVER_PATH}'">
              <div class="info">
                <strong>${escapeHtml(track.title)}</strong>
                <span class="artist">${escapeHtml(track.artist)}</span>
              </div>
              <span class="score-pill">${track.score.toFixed(2)}</span>
              <button class="btn-play-track" onclick="handlePlayFeedTrack('${escapeHtml(track.id)}'); closeAllModals();" title="Play Track">▶</button>
            </div>
          `).join('')}
        </div>
        <div class="performance-summary">
          <strong>Heap Comparison Metric:</strong> ${res.heapComparisons} comparisons performed.<br>
          <strong>Full Array Sort Metric:</strong> ${res.fullSortComparisons} comparisons estimated.<br>
          <span class="text-green font-bold">Time Complexity: O(n + K log n)</span>
        </div>
      `;
      alertModal(`Top-${k} Algorithmic Feed`, modalContent, 'success');
    });
  }

  const formAddCandidate = document.getElementById('form-add-candidate');
  if (formAddCandidate) {
    formAddCandidate.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('input-candidate-title').value.trim();
      const artist = document.getElementById('input-candidate-artist').value.trim();
      const score = parseFloat(document.getElementById('input-candidate-score').value) || 0.85;
      const picker = document.getElementById('select-candidate-catalog');
      const catalogMatch = resolveCatalogSong(title, picker ? picker.value : '');

      if (title && artist) {
        const newTrack = {
          id: `t_${Date.now()}`,
          catalogId: catalogMatch ? catalogMatch.catalogId : null,
          title,
          artist,
          score: Math.max(0.01, Math.min(1.0, score)),
          category: catalogMatch ? catalogMatch.category : 'User Added',
          duration: catalogMatch ? catalogMatch.duration : '00:00',
          durationSeconds: catalogMatch ? catalogMatch.durationSeconds : 0,
          album: catalogMatch ? catalogMatch.album : 'Custom Entry',
          src: catalogMatch ? catalogMatch.src : null,
          cover: catalogMatch ? catalogMatch.cover : DEFAULT_COVER_PATH
        };
        const res = homeFeedHeap.insert(newTrack);
        sounds.playBoostSound();
        logOperation('feed', 'INSERT (O(log n))', res.comparisons, res.message);
        document.getElementById('input-candidate-title').value = '';
        document.getElementById('input-candidate-artist').value = '';
        if (picker) picker.value = '';
        renderHomeFeedUI();
      }
    });
  }

  // --- Play Queue & Audio Player Controls ---
  const btnNext = document.getElementById('btn-play-next');
  const btnPrev = document.getElementById('btn-play-prev');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playerBtnPrev = document.getElementById('player-btn-prev');
  const playerBtnNext = document.getElementById('player-btn-next');
  const playerBtnToggle = document.getElementById('player-btn-toggle');
  const playerBtnShuffle = document.getElementById('player-btn-shuffle');
  const playerBtnRepeat = document.getElementById('player-btn-repeat');
  const playerBtnMute = document.getElementById('player-btn-mute');
  const seekSlider = document.getElementById('playback-seek-slider');
  const volumeSlider = document.getElementById('volume-slider');

  if (btnNext) btnNext.addEventListener('click', () => playNextTrack(false));
  if (playerBtnNext) playerBtnNext.addEventListener('click', () => playNextTrack(false));

  if (btnPrev) btnPrev.addEventListener('click', () => playPrevTrack());
  if (playerBtnPrev) playerBtnPrev.addEventListener('click', () => playPrevTrack());

  if (btnPlayPause) btnPlayPause.addEventListener('click', () => togglePlayPause());
  if (playerBtnToggle) playerBtnToggle.addEventListener('click', () => togglePlayPause());

  if (playerBtnShuffle) playerBtnShuffle.addEventListener('click', () => toggleShuffle());
  if (playerBtnRepeat) playerBtnRepeat.addEventListener('click', () => cycleRepeatMode());
  if (playerBtnMute) playerBtnMute.addEventListener('click', () => toggleMute());

  if (seekSlider) {
    seekSlider.addEventListener('input', (e) => {
      isSeeking = true;
      const pct = parseFloat(e.target.value) || 0;
      const duration = getActiveDurationSeconds();
      const targetSec = (pct / 100) * duration;
      updateProgressUI(targetSec, duration);
    });

    seekSlider.addEventListener('change', (e) => {
      const pct = parseFloat(e.target.value) || 0;
      seekToPercent(pct);
      isSeeking = false;
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      setVolume(isNaN(val) ? 0.75 : val);
    });
  }

  const formAddToQueue = document.getElementById('form-add-to-queue');
  if (formAddToQueue) {
    formAddToQueue.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('input-queue-title').value.trim();
      const artist = document.getElementById('input-queue-artist').value.trim();
      const actionType = document.getElementById('select-queue-action').value;
      const picker = document.getElementById('select-queue-catalog');
      const catalogMatch = resolveCatalogSong(title, picker ? picker.value : '');

      if (title && artist) {
        const track = {
          id: `q_${Date.now()}`,
          catalogId: catalogMatch ? catalogMatch.catalogId : null,
          title,
          artist,
          duration: catalogMatch ? catalogMatch.duration : '00:00',
          durationSeconds: catalogMatch ? catalogMatch.durationSeconds : 0,
          album: catalogMatch ? catalogMatch.album : 'Queued Single',
          src: catalogMatch ? catalogMatch.src : null,
          cover: catalogMatch ? catalogMatch.cover : DEFAULT_COVER_PATH
        };

        const wasEmpty = playQueueDLL.length === 0;
        let res;
        if (actionType === 'PLAY_NEXT') {
          res = playQueueDLL.insertAfterCurrent(track);
          logOperation('queue', 'PLAY_NEXT (Insert After Current, O(1))', res.steps, res.message);
        } else {
          res = playQueueDLL.append(track);
          logOperation('queue', 'APPEND_QUEUE (Insert at Tail, O(1))', res.steps, res.message);
        }

        if (wasEmpty && playQueueDLL.current) {
          loadTrack(playQueueDLL.current.track, false);
        }

        sounds.playClickSound();
        document.getElementById('input-queue-title').value = '';
        document.getElementById('input-queue-artist').value = '';
        if (picker) picker.value = '';
        renderPlayQueueUI();
      }
    });
  }

  // Notification Queue Controls
  const btnSimulateAlert = document.getElementById('btn-simulate-alert');
  if (btnSimulateAlert) {
    btnSimulateAlert.addEventListener('click', () => {
      const simulatedTitles = [
        { title: 'New Single Out: Pritam', body: 'Pritam & Arijit Singh "Ilahi" is queued and ready to play!', cat: 'Music' },
        { title: 'Friend Activity: Sarvesh', body: 'Sarvesh shared "For A Reason" by Karan Aujla with you.', cat: 'Social' },
        { title: 'Live Concert Alert', body: 'Arijit Singh Pune tour tickets now live!', cat: 'Event' },
        { title: 'Daily Mix Refreshed', body: 'Max-Heap updated with 6 real local MP3 tracks.', cat: 'Algo' }
      ];
      const randomAlert = simulatedTitles[Math.floor(Math.random() * simulatedTitles.length)];
      const res = alertQueue.enqueue({
        title: randomAlert.title,
        body: randomAlert.body,
        category: randomAlert.cat
      });
      sounds.playAlertSound();
      logOperation('queue', 'ENQUEUE_ALERT (O(1))', res.steps, res.message);
      renderAlertQueueUI();
    });
  }

  const btnDequeueAlert = document.getElementById('btn-dequeue-alert');
  if (btnDequeueAlert) {
    btnDequeueAlert.addEventListener('click', () => {
      const res = alertQueue.dequeue();
      sounds.playClickSound();
      logOperation('queue', 'DEQUEUE_ALERT (O(1))', res.steps, res.message);
      renderAlertQueueUI();
      if (res.item) {
        alertModal('Delivered Oldest Alert (FIFO)', `
          <div class="alert-details">
            <span class="badge-front">${res.item.category}</span>
            <h3>${escapeHtml(res.item.title)}</h3>
            <p>${escapeHtml(res.item.body)}</p>
            <span class="text-xs text-muted">Received at: ${res.item.timestamp}</span>
          </div>
        `, 'info');
      }
    });
  }

  const btnOpenInbox = document.getElementById('btn-open-inbox');
  if (btnOpenInbox) {
    btnOpenInbox.addEventListener('click', () => {
      alertQueue.markAllRead();
      renderAlertQueueUI();
      openModal('modal-inbox');
    });
  }

  // --- Playlist Editor (Undo/Redo) Controls ---
  const btnUndo = document.getElementById('btn-undo');
  if (btnUndo) {
    btnUndo.addEventListener('click', handleUndo);
  }

  const btnRedo = document.getElementById('btn-redo');
  if (btnRedo) {
    btnRedo.addEventListener('click', handleRedo);
  }

  const formAddPlaylist = document.getElementById('form-add-playlist-track');
  if (formAddPlaylist) {
    formAddPlaylist.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('input-pl-title').value.trim();
      const artist = document.getElementById('input-pl-artist').value.trim();
      const picker = document.getElementById('select-playlist-catalog');
      const catalogMatch = resolveCatalogSong(title, picker ? picker.value : '');

      if (title && artist) {
        const track = {
          id: `p_${Date.now()}`,
          catalogId: catalogMatch ? catalogMatch.catalogId : null,
          title,
          artist,
          duration: catalogMatch ? catalogMatch.duration : '00:00',
          durationSeconds: catalogMatch ? catalogMatch.durationSeconds : 0,
          album: catalogMatch ? catalogMatch.album : 'Playlist Track',
          src: catalogMatch ? catalogMatch.src : null,
          cover: catalogMatch ? catalogMatch.cover : DEFAULT_COVER_PATH
        };
        const res = playlistEditor.addTrack(track);
        sounds.playClickSound();
        logOperation('playlist', 'ADD_TRACK (Pushed Inverse to UndoStack, O(1))', res.steps, res.message);
        document.getElementById('input-pl-title').value = '';
        document.getElementById('input-pl-artist').value = '';
        if (picker) picker.value = '';
        renderPlaylistUI();
      }
    });
  }

  // Source Code Modal Triggers
  document.querySelectorAll('.btn-view-source').forEach(btn => {
    btn.addEventListener('click', () => {
      const dsKey = btn.dataset.ds;
      openSourceCodeModal(dsKey);
    });
  });

  // Modal close buttons
  document.querySelectorAll('.modal-close-btn, .modal-backdrop').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.classList.contains('modal-close-btn')) {
        closeAllModals();
      }
    });
  });
}

function populateCatalogPickers() {
  const pickers = document.querySelectorAll('.catalog-picker');
  pickers.forEach(selectEl => {
    SONG_CATALOG.forEach(song => {
      const opt = document.createElement('option');
      opt.value = song.catalogId;
      opt.textContent = `${song.title} — ${song.artist} (${song.duration})`;
      selectEl.appendChild(opt);
    });

    selectEl.addEventListener('change', () => {
      const song = SONG_CATALOG.find(s => s.catalogId === selectEl.value);
      const titleInput = document.getElementById(selectEl.dataset.titleTarget);
      const artistInput = document.getElementById(selectEl.dataset.artistTarget);
      if (song && titleInput && artistInput) {
        titleInput.value = song.title;
        artistInput.value = song.artist;
      }
    });
  });
}

function setupKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    // Ctrl + Z for Undo
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      handleUndo();
    }
    // Ctrl + Y or Ctrl + Shift + Z for Redo
    if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
      e.preventDefault();
      handleRedo();
    }
    // Spacebar to toggle Play/Pause when not typing in a form control
    if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      togglePlayPause();
    }
  });
}

// Global action helpers for inline button onclick attributes
window.handleQuickFollow = (u, v) => {
  const res = socialGraph.follow(u, v);
  sounds.playBoostSound();
  logOperation('graph', 'FOLLOW_EDGE (Quick Recommendation)', res.steps, res.message);
  renderSocialGraphUI();
};

window.handleBoostTrack = (id, delta) => {
  const res = homeFeedHeap.updateScore(id, delta);
  if (delta > 0) {
    sounds.playBoostSound();
  } else {
    sounds.playClickSound();
  }
  logOperation('feed', `UPDATE_SCORE (${delta > 0 ? 'siftUp' : 'siftDown'}, O(log n))`, res.comparisons, res.message);
  renderHomeFeedUI();
};

window.handlePlayFeedTrack = (trackId) => {
  const track = homeFeedHeap.heap.find(t => t.id === trackId);
  if (!track) return;
  playTrackThroughQueue(track, 'feed');
};

window.handleQueueFromFeed = (trackId) => {
  const track = homeFeedHeap.heap.find(t => t.id === trackId);
  if (!track) return;
  const cloned = { ...track, id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` };
  const wasEmpty = playQueueDLL.length === 0;
  const res = playQueueDLL.append(cloned);
  if (wasEmpty && playQueueDLL.current) {
    loadTrack(playQueueDLL.current.track, false);
  }
  sounds.playClickSound();
  logOperation('feed', 'QUEUE_FROM_HEAP (O(1))', res.steps, `Sent "${track.title}" from Max-Heap feed to Play Queue tail.`);
  logOperation('queue', 'APPEND_QUEUE (From Feed, O(1))', res.steps, res.message);
  renderPlayQueueUI();
};

window.handleAddToPlaylistFromFeed = (trackId) => {
  const track = homeFeedHeap.heap.find(t => t.id === trackId);
  if (!track) return;
  const cloned = { ...track, id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` };
  const res = playlistEditor.addTrack(cloned);
  sounds.playClickSound();
  logOperation('feed', 'ADD_TO_PLAYLIST (O(1))', res.steps, `Added "${track.title}" from Max-Heap feed to Playlist.`);
  logOperation('playlist', 'ADD_TRACK (From Feed, O(1))', res.steps, res.message);
  renderPlaylistUI();
};

window.handlePlayPlaylistTrack = (idx) => {
  const tracks = playlistEditor.getTracks();
  const track = tracks[idx];
  if (!track) return;
  playTrackThroughQueue(track, 'playlist');
};

function playTrackThroughQueue(track, sourceModule) {
  const dllArray = playQueueDLL.toArray();
  const existing = dllArray.find(item =>
    (track.catalogId && item.track.catalogId === track.catalogId) ||
    (item.track.title.toLowerCase() === track.title.toLowerCase() &&
      item.track.artist.toLowerCase() === track.artist.toLowerCase())
  );

  let steps = 1;
  if (existing) {
    const res = playQueueDLL.setCurrent(existing.node);
    steps = res.steps;
    logOperation('queue', 'SYNC_PLAY_EXISTING (O(1))', steps, `Switched DLL current pointer to "${existing.track.title}".`);
  } else {
    const cloned = { ...track, id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` };
    const insertRes = playQueueDLL.insertAfterCurrent(cloned);
    const setRes = playQueueDLL.setCurrent(insertRes.node);
    steps = insertRes.steps + setRes.steps;
    logOperation('queue', 'INSERT_AND_PLAY (O(1))', steps, `Inserted "${cloned.title}" into DLL and set as CURRENT.`);
  }

  if (sourceModule === 'feed' || sourceModule === 'playlist') {
    logOperation(sourceModule, 'PLAY_TRACK', steps, `Started playing "${track.title}" via DoublyLinkedList queue.`);
  }

  loadTrack(playQueueDLL.current.track, true);
  renderPlayQueueUI();
}

window.handleSetCurrentNode = (nodeId) => {
  const dllArray = playQueueDLL.toArray();
  const match = dllArray.find(item => item.node.id === nodeId);
  if (match) {
    const res = playQueueDLL.setCurrent(match.node);
    logOperation('queue', 'SET_CURRENT_TRACK (O(1))', res.steps, res.message);
    loadTrack(match.node.track, true);
    renderPlayQueueUI();
  }
};

window.handleRemoveNode = (nodeId) => {
  const dllArray = playQueueDLL.toArray();
  const match = dllArray.find(item => item.node.id === nodeId);
  if (match) {
    const wasCurrent = playQueueDLL.current === match.node;
    const wasPlaying = isPlaying;
    const res = playQueueDLL.removeNode(match.node);
    shufflePlayedNodeIds.delete(nodeId);
    sounds.playClickSound();
    logOperation('queue', 'REMOVE_NODE (Pointer Relinking, O(1))', res.steps, res.message);
    if (wasCurrent) {
      if (playQueueDLL.current) {
        loadTrack(playQueueDLL.current.track, wasPlaying);
      } else {
        loadTrack(null, false);
      }
    }
    renderPlayQueueUI();
  }
};

window.handleMoveTrack = (fromIdx, toIdx) => {
  const res = playlistEditor.moveTrack(fromIdx, toIdx);
  sounds.playClickSound();
  logOperation('playlist', 'MOVE_TRACK (Pushed Inverse to UndoStack, O(1))', res.steps, res.message);
  renderPlaylistUI();
};

window.handleRemovePlaylistTrack = (idx) => {
  const res = playlistEditor.removeTrack(idx);
  sounds.playClickSound();
  logOperation('playlist', 'REMOVE_TRACK (Pushed Inverse to UndoStack, O(1))', res.steps, res.message);
  renderPlaylistUI();
};

function handleUndo() {
  const res = playlistEditor.undo();
  if (res.success) {
    sounds.playSkipSound();
    logOperation('playlist', 'UNDO_COMMAND (O(1))', res.steps, res.message);
    renderPlaylistUI();
  }
}

function handleRedo() {
  const res = playlistEditor.redo();
  if (res.success) {
    sounds.playSkipSound();
    logOperation('playlist', 'REDO_COMMAND (O(1))', res.steps, res.message);
    renderPlaylistUI();
  }
}

window.closeAllModals = closeAllModals;

// ----------------------------------------------------------------------------
// HTML5 AUDIO PLAYBACK ENGINE
// ----------------------------------------------------------------------------
function setupAudioPlayerListeners() {
  audioPlayer.addEventListener('loadedmetadata', () => {
    const duration = audioPlayer.duration;
    if (Number.isFinite(duration) && duration > 0) {
      const formatted = formatTime(duration);
      if (playQueueDLL.current && playQueueDLL.current.track) {
        playQueueDLL.current.track.duration = formatted;
        playQueueDLL.current.track.durationSeconds = Math.round(duration);
      }
      updateProgressUI(audioPlayer.currentTime, duration);
      renderPlayQueueUI();
    }
  });

  audioPlayer.addEventListener('timeupdate', () => {
    if (isSeeking) return;
    const duration = getActiveDurationSeconds();
    updateProgressUI(audioPlayer.currentTime || 0, duration);
  });

  audioPlayer.addEventListener('play', () => {
    isPlaying = true;
    playbackErrorMsg = '';
    updatePlayerControlsUI();
    renderPlayQueueUI();
  });

  audioPlayer.addEventListener('pause', () => {
    isPlaying = false;
    updatePlayerControlsUI();
    renderPlayQueueUI();
  });

  audioPlayer.addEventListener('ended', () => {
    playNextTrack(true);
  });

  audioPlayer.addEventListener('error', () => {
    // Ignore error events when source was intentionally cleared
    if (!loadedTrackSrc) return;
    const mediaError = audioPlayer.error;
    const errorCodeMap = {
      1: 'Audio loading was aborted.',
      2: 'Network error while fetching audio file.',
      3: 'Audio file could not be decoded.',
      4: 'Audio file missing or unsupported format.'
    };
    const reason = (mediaError && errorCodeMap[mediaError.code]) || 'Audio playback failed.';
    playbackErrorMsg = reason;
    isPlaying = false;
    const trackTitle = playQueueDLL.current?.track?.title || 'Unknown Track';
    logOperation('queue', 'AUDIO_ERROR', 1, `Failed to load "${trackTitle}": ${reason}`);
    updatePlayerControlsUI();
    renderPlayQueueUI();
  });
}

function getActiveDurationSeconds() {
  if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
    return audioPlayer.duration;
  }
  return playQueueDLL.current?.track?.durationSeconds || 0;
}

function loadTrack(track, autoPlay = false) {
  playbackErrorMsg = '';

  if (!track) {
    audioPlayer.pause();
    loadedTrackSrc = null;
    audioPlayer.removeAttribute('src');
    audioPlayer.load();
    isPlaying = false;
    updateProgressUI(0, 0);
    updatePlayerControlsUI();
    renderPlayQueueUI();
    return;
  }

  if (playQueueDLL.current) {
    shufflePlayedNodeIds.add(playQueueDLL.current.id);
  }

  if (!track.src) {
    audioPlayer.pause();
    loadedTrackSrc = null;
    audioPlayer.removeAttribute('src');
    audioPlayer.load();
    isPlaying = false;
    playbackErrorMsg = 'No MP3 file linked for this custom track.';
    logOperation('queue', 'AUDIO_UNAVAILABLE', 1, `"${track.title}" has metadata only (no MP3 file in assets/songs).`);
    updateProgressUI(0, track.durationSeconds || 0);
    updatePlayerControlsUI();
    renderPlayQueueUI();
    return;
  }

  const encodedSrc = encodeURI(track.src);
  if (loadedTrackSrc !== encodedSrc) {
    audioPlayer.pause();
    loadedTrackSrc = encodedSrc;
    audioPlayer.src = encodedSrc;
    audioPlayer.load();
  } else {
    audioPlayer.currentTime = 0;
  }

  updateProgressUI(0, track.durationSeconds || 0);
  updatePlayerControlsUI();

  if (autoPlay) {
    playCurrentAudio();
  }
}

function playCurrentAudio() {
  if (!playQueueDLL.current && playQueueDLL.head) {
    playQueueDLL.setCurrent(playQueueDLL.head);
  }
  const track = playQueueDLL.current?.track;
  if (!track) {
    logOperation('queue', 'PLAY_SKIPPED', 1, 'Play queue is empty. Add a track to begin playback.');
    return;
  }

  if (!track.src) {
    playbackErrorMsg = 'No MP3 file linked for this custom track.';
    isPlaying = false;
    logOperation('queue', 'AUDIO_ERROR', 1, `Cannot play "${track.title}": no MP3 path available.`);
    updatePlayerControlsUI();
    renderPlayQueueUI();
    return;
  }

  const encodedSrc = encodeURI(track.src);
  if (loadedTrackSrc !== encodedSrc) {
    loadTrack(track, true);
    return;
  }

  playbackErrorMsg = '';
  const playPromise = audioPlayer.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        isPlaying = true;
        updatePlayerControlsUI();
        renderPlayQueueUI();
      })
      .catch((err) => {
        if (err && err.name === 'AbortError') return;
        isPlaying = false;
        playbackErrorMsg = err?.message || 'Playback blocked or failed.';
        logOperation('queue', 'PLAYBACK_ERROR', 1, `Could not play "${track.title}": ${playbackErrorMsg}`);
        updatePlayerControlsUI();
        renderPlayQueueUI();
      });
  }
}

function pauseCurrentAudio() {
  audioPlayer.pause();
  isPlaying = false;
  updatePlayerControlsUI();
  renderPlayQueueUI();
}

function togglePlayPause() {
  if (!playQueueDLL.current && playQueueDLL.head) {
    const res = playQueueDLL.setCurrent(playQueueDLL.head);
    loadTrack(playQueueDLL.head.track, true);
    logOperation('queue', 'PLAY_AUDIO (O(1))', res.steps, `Started playing "${playQueueDLL.head.track.title}".`);
    renderPlayQueueUI();
    return;
  }

  if (isPlaying) {
    pauseCurrentAudio();
    const title = playQueueDLL.current?.track?.title || 'Current Track';
    logOperation('queue', 'PAUSE_AUDIO', 1, `Paused "${title}" at ${formatTime(audioPlayer.currentTime || 0)}.`);
  } else {
    playCurrentAudio();
    const title = playQueueDLL.current?.track?.title || 'Current Track';
    logOperation('queue', 'PLAY_AUDIO', 1, `Playing "${title}".`);
  }
}

function playNextTrack(isAutoAdvance = false) {
  if (playQueueDLL.length === 0) {
    loadTrack(null, false);
    return;
  }

  // Repeat One: replay current track when it ends automatically
  if (isAutoAdvance && repeatMode === 'one' && playQueueDLL.current) {
    audioPlayer.currentTime = 0;
    playCurrentAudio();
    logOperation('queue', 'REPEAT_ONE (O(1))', 1, `Replaying "${playQueueDLL.current.track.title}" in Repeat-One mode.`);
    renderPlayQueueUI();
    return;
  }

  // Shuffle Mode: pick an unplayed node from DLL (or reset pool on Repeat All / manual skip)
  if (shuffleMode && playQueueDLL.length > 1) {
    const allNodes = playQueueDLL.toArray().map(item => item.node);
    if (playQueueDLL.current) {
      shufflePlayedNodeIds.add(playQueueDLL.current.id);
    }

    let candidates = allNodes.filter(n => !shufflePlayedNodeIds.has(n.id));
    if (candidates.length === 0) {
      if (isAutoAdvance && repeatMode === 'off') {
        pauseCurrentAudio();
        audioPlayer.currentTime = 0;
        updateProgressUI(0, getActiveDurationSeconds());
        logOperation('queue', 'SHUFFLE_COMPLETE', 1, 'Finished all tracks in shuffled queue.');
        return;
      }
      shufflePlayedNodeIds.clear();
      candidates = allNodes.filter(n => n !== playQueueDLL.current);
    }

    const randomNode = candidates[Math.floor(Math.random() * candidates.length)];
    const res = playQueueDLL.setCurrent(randomNode);
    loadTrack(randomNode.track, true);
    logOperation('queue', 'SHUFFLE_NEXT (O(1))', res.steps, `Shuffled to "${randomNode.track.title}".`);
    renderPlayQueueUI();
    return;
  }

  // Sequential DoublyLinkedList traversal
  const res = playQueueDLL.next();
  if (res.success && res.current) {
    loadTrack(res.current.track, true);
    logOperation('queue', isAutoAdvance ? 'AUTO_ADVANCE (O(1))' : 'NEXT_TRACK (O(1))', res.steps, res.message);
  } else if (repeatMode === 'all' && playQueueDLL.head) {
    const wrapRes = playQueueDLL.setCurrent(playQueueDLL.head);
    loadTrack(playQueueDLL.head.track, true);
    logOperation('queue', 'REPEAT_ALL_LOOP (O(1))', wrapRes.steps, `Looped from TAIL back to HEAD: "${playQueueDLL.head.track.title}".`);
  } else if (isAutoAdvance) {
    pauseCurrentAudio();
    audioPlayer.currentTime = 0;
    updateProgressUI(0, getActiveDurationSeconds());
    logOperation('queue', 'QUEUE_ENDED', 1, 'Reached tail of DoublyLinkedList queue. Playback stopped.');
  } else {
    logOperation('queue', 'NEXT_TRACK (O(1))', res.steps, res.message);
  }

  renderPlayQueueUI();
}

function playPrevTrack() {
  if (playQueueDLL.length === 0) return;

  if (playQueueDLL.current && playQueueDLL.current.prev) {
    const res = playQueueDLL.prev();
    loadTrack(res.current.track, true);
    logOperation('queue', 'PREV_TRACK (O(1))', res.steps, res.message);
  } else if (repeatMode === 'all' && playQueueDLL.tail) {
    const wrapRes = playQueueDLL.setCurrent(playQueueDLL.tail);
    loadTrack(playQueueDLL.tail.track, true);
    logOperation('queue', 'REPEAT_ALL_PREV (O(1))', wrapRes.steps, `Wrapped from HEAD to TAIL: "${playQueueDLL.tail.track.title}".`);
  } else if (playQueueDLL.current) {
    audioPlayer.currentTime = 0;
    updateProgressUI(0, getActiveDurationSeconds());
    logOperation('queue', 'PREV_TRACK (O(1))', 1, 'Already at head of play queue — restarted current track.');
  }

  renderPlayQueueUI();
}

function toggleShuffle() {
  shuffleMode = !shuffleMode;
  shufflePlayedNodeIds.clear();
  if (shuffleMode && playQueueDLL.current) {
    shufflePlayedNodeIds.add(playQueueDLL.current.id);
  }
  updatePlayerControlsUI();
  logOperation('queue', 'SHUFFLE_MODE', 1, `Shuffle ${shuffleMode ? 'enabled' : 'disabled'}.`);
}

function cycleRepeatMode() {
  const order = ['off', 'all', 'one'];
  const nextIdx = (order.indexOf(repeatMode) + 1) % order.length;
  repeatMode = order[nextIdx];
  updatePlayerControlsUI();
  const labels = { off: 'Off', all: 'Repeat Queue (All)', one: 'Repeat Current Track (One)' };
  logOperation('queue', 'REPEAT_MODE', 1, `Repeat mode set to: ${labels[repeatMode]}.`);
}

function seekToPercent(pct) {
  const duration = getActiveDurationSeconds();
  if (!duration || duration <= 0) return;
  const clampedPct = Math.max(0, Math.min(100, pct));
  const targetSec = (clampedPct / 100) * duration;
  if (loadedTrackSrc) {
    audioPlayer.currentTime = targetSec;
  }
  updateProgressUI(targetSec, duration);
  logOperation('queue', 'SEEK_AUDIO', 1, `Seeked to ${formatTime(targetSec)} / ${formatTime(duration)}.`);
}

function setVolume(val) {
  const clamped = Math.max(0, Math.min(1, val));
  audioPlayer.volume = clamped;
  if (clamped > 0) {
    audioPlayer.muted = false;
    lastVolumeBeforeMute = clamped;
  }
  updateVolumeUI();
}

function toggleMute() {
  if (audioPlayer.muted || audioPlayer.volume === 0) {
    audioPlayer.muted = false;
    if (audioPlayer.volume === 0) {
      audioPlayer.volume = lastVolumeBeforeMute > 0 ? lastVolumeBeforeMute : 0.75;
    }
    logOperation('queue', 'UNMUTE_AUDIO', 1, `Audio unmuted (Volume: ${Math.round(audioPlayer.volume * 100)}%).`);
  } else {
    lastVolumeBeforeMute = audioPlayer.volume;
    audioPlayer.muted = true;
    logOperation('queue', 'MUTE_AUDIO', 1, 'Audio muted.');
  }
  updateVolumeUI();
}

function updateProgressUI(currentSec, totalSec) {
  const safeTotal = Number.isFinite(totalSec) && totalSec > 0 ? totalSec : 0;
  const safeCurrent = Number.isFinite(currentSec) && currentSec >= 0 ? Math.min(currentSec, safeTotal || currentSec) : 0;
  const pct = safeTotal > 0 ? Math.min(100, (safeCurrent / safeTotal) * 100) : 0;

  const currentTimeEl = document.getElementById('playback-current-time');
  const totalTimeEl = document.getElementById('playback-total-time');
  const progressBar = document.getElementById('playback-progress-bar');
  const seekSlider = document.getElementById('playback-seek-slider');

  if (currentTimeEl) currentTimeEl.textContent = formatTime(safeCurrent);
  if (totalTimeEl) totalTimeEl.textContent = formatTime(safeTotal);
  if (progressBar) progressBar.style.width = `${pct}%`;
  if (seekSlider && !isSeeking) seekSlider.value = pct.toFixed(1);
}

function updateVolumeUI() {
  const effectiveVol = audioPlayer.muted ? 0 : audioPlayer.volume;
  const pct = Math.round(effectiveVol * 100);

  const volFill = document.getElementById('volume-fill-bar');
  const volSlider = document.getElementById('volume-slider');
  const muteBtn = document.getElementById('player-btn-mute');

  if (volFill) volFill.style.width = `${pct}%`;
  if (volSlider) volSlider.value = effectiveVol.toFixed(2);
  if (muteBtn) {
    if (audioPlayer.muted || effectiveVol === 0) {
      muteBtn.textContent = '🔇';
      muteBtn.title = 'Unmute';
    } else if (effectiveVol < 0.35) {
      muteBtn.textContent = '🔈';
      muteBtn.title = `Volume: ${pct}% (Click to Mute)`;
    } else if (effectiveVol < 0.7) {
      muteBtn.textContent = '🔉';
      muteBtn.title = `Volume: ${pct}% (Click to Mute)`;
    } else {
      muteBtn.textContent = '🔊';
      muteBtn.title = `Volume: ${pct}% (Click to Mute)`;
    }
  }
}

function updatePlayerControlsUI() {
  const icon = isPlaying ? '⏸' : '▶';
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playerBtnToggle = document.getElementById('player-btn-toggle');
  const shuffleBtn = document.getElementById('player-btn-shuffle');
  const repeatBtn = document.getElementById('player-btn-repeat');

  if (btnPlayPause) btnPlayPause.textContent = icon;
  if (playerBtnToggle) playerBtnToggle.textContent = icon;

  if (shuffleBtn) {
    shuffleBtn.classList.toggle('active-mode', shuffleMode);
    shuffleBtn.setAttribute('aria-pressed', String(shuffleMode));
    shuffleBtn.title = `Shuffle: ${shuffleMode ? 'On' : 'Off'}`;
  }

  if (repeatBtn) {
    repeatBtn.classList.toggle('active-mode', repeatMode !== 'off');
    repeatBtn.setAttribute('aria-pressed', String(repeatMode !== 'off'));
    repeatBtn.textContent = repeatMode === 'one' ? '🔂' : '🔁';
    const repeatTitles = { off: 'Repeat: Off', all: 'Repeat: Queue (All)', one: 'Repeat: Track (One)' };
    repeatBtn.title = repeatTitles[repeatMode];
  }
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

// ----------------------------------------------------------------------------
// OPERATION LOGGING & STEP COUNTER
// ----------------------------------------------------------------------------
function logOperation(module, opName, steps, message) {
  const logContainer = document.getElementById(`${module}-operation-log`);
  if (!logContainer) return;

  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  entry.innerHTML = `
    <div class="log-header">
      <span class="log-time">[${timestamp}]</span>
      <span class="log-op">${escapeHtml(opName)}</span>
      <span class="log-steps-badge">${steps} step${steps === 1 ? '' : 's'}</span>
    </div>
    <div class="log-msg">${escapeHtml(message)}</div>
  `;

  logContainer.insertBefore(entry, logContainer.firstChild);

  // Keep maximum 20 entries
  while (logContainer.children.length > 20) {
    logContainer.removeChild(logContainer.lastChild);
  }
}

// ----------------------------------------------------------------------------
// MODAL MANAGEMENT & SOURCE CODE VIEWER
// ----------------------------------------------------------------------------
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
}

function alertModal(title, contentHTML, type = 'info') {
  const alertEl = document.getElementById('modal-alert');
  if (alertEl) {
    document.getElementById('alert-modal-title').textContent = title;
    document.getElementById('alert-modal-body').innerHTML = contentHTML;
    openModal('modal-alert');
  }
}

const SOURCE_SNIPPETS = {
  graph: `/**
 * DIRECTED GRAPH - ADJACENCY LIST USING DUAL MAPS
 * Time Complexity:
 * - addVertex: O(1) avg
 * - follow / unfollow: O(1) avg
 * - doesFollow: O(1) avg
 * - getMutualFollowing: O(min(dA, dB))
 * - getFriendSuggestions: O(V + E) BFS
 */
class DirectedGraph {
  constructor() {
    this.following = new Map(); // Map<UserId, Set<UserId>>
    this.followers = new Map(); // Map<UserId, Set<UserId>>
  }

  follow(u, v) {
    if (!this.following.has(u) || !this.following.has(v)) return false;
    this.following.get(u).add(v);
    this.followers.get(v).add(u);
    return true;
  }

  doesFollow(u, v) {
    return this.following.get(u)?.has(v) ?? false; // O(1) average lookup
  }

  getMutualFollowing(u, v) {
    const setA = this.following.get(u);
    const setB = this.following.get(v);
    // Iterate smaller set for O(min(|A|, |B|)) optimality
    const smaller = setA.size < setB.size ? setA : setB;
    const larger = setA.size < setB.size ? setB : setA;
    const mutual = [];
    for (const friend of smaller) {
      if (larger.has(friend)) mutual.push(friend);
    }
    return mutual;
  }
}`,

  heap: `/**
 * BINARY MAX-HEAP WITH INDEX MAP
 * Time Complexity:
 * - buildHeap: O(n) Floyd's bottom-up
 * - insert: O(log n)
 * - extractMax: O(log n)
 * - peek: O(1)
 * - updateScore (boost/decay): O(log n)
 */
class MaxHeap {
  constructor() {
    this.heap = [];
    this.indexMap = new Map(); // O(1) lookup: trackId -> arrayIndex
  }

  parent(i) { return Math.floor((i - 1) / 2); }
  left(i)   { return 2 * i + 1; }
  right(i)  { return 2 * i + 2; }

  _swap(i, j) {
    const tmp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = tmp;
    this.indexMap.set(this.heap[i].id, i);
    this.indexMap.set(this.heap[j].id, j);
  }

  siftUp(i) {
    while (i > 0 && this.heap[i].score > this.heap[this.parent(i)].score) {
      this._swap(i, this.parent(i));
      i = this.parent(i);
    }
  }

  siftDown(i) {
    const n = this.heap.length;
    while (this.left(i) < n) {
      let maxIdx = i;
      const l = this.left(i), r = this.right(i);
      if (this.heap[l].score > this.heap[maxIdx].score) maxIdx = l;
      if (r < n && this.heap[r].score > this.heap[maxIdx].score) maxIdx = r;
      if (maxIdx !== i) {
        this._swap(i, maxIdx);
        i = maxIdx;
      } else break;
    }
  }

  updateScore(id, delta) {
    const idx = this.indexMap.get(id); // O(1) lookup
    this.heap[idx].score += delta;
    if (delta > 0) this.siftUp(idx);   // O(log n)
    else this.siftDown(idx);           // O(log n)
  }
}`,

  dll: `/**
 * DOUBLY LINKED LIST - SPOTIFY PLAYBACK QUEUE
 * Time Complexity:
 * - next / prev track: O(1)
 * - insertAfterCurrent ("Play Next"): O(1)
 * - append ("Add to Queue"): O(1)
 * - removeNode: O(1) direct pointer relinking
 */
class TrackNode {
  constructor(track) {
    this.track = track;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
  }

  insertAfterCurrent(track) {
    if (!this.current || this.current === this.tail) {
      return this.append(track);
    }
    const node = new TrackNode(track);
    node.next = this.current.next;
    node.prev = this.current;
    this.current.next.prev = node;
    this.current.next = node;
    return node; // O(1) pointer updates
  }

  next() {
    if (this.current?.next) {
      this.current = this.current.next;
      return true;
    }
    return false;
  }

  removeNode(node) {
    if (node.prev) node.prev.next = node.next;
    else this.head = node.next;
    if (node.next) node.next.prev = node.prev;
    else this.tail = node.prev;
    if (this.current === node) this.current = node.next || node.prev;
  }
}`,

  queue: `/**
 * LINKED FIFO QUEUE - NOTIFICATION & ALERT DELIVERY
 * Time Complexity:
 * - enqueue: O(1) at rear pointer
 * - dequeue: O(1) from front pointer
 * - peek: O(1)
 */
class QueueNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class FIFOQueue {
  constructor() {
    this.front = null;
    this.rear = null;
    this.length = 0;
  }

  enqueue(data) {
    const node = new QueueNode(data);
    if (!this.rear) {
      this.front = node;
      this.rear = node;
    } else {
      this.rear.next = node;
      this.rear = node;
    }
    this.length++;
  }

  dequeue() {
    if (!this.front) return null;
    const item = this.front.data;
    this.front = this.front.next;
    if (!this.front) this.rear = null;
    this.length--;
    return item;
  }
}`,

  stack: `/**
 * LIFO STACK - COMMAND PATTERN PLAYLIST UNDO/REDO
 * Time Complexity:
 * - push: O(1)
 * - pop: O(1)
 * Space Complexity:
 * - O(1) auxiliary per edit using compact inverse commands!
 */
class PlaylistManager {
  constructor(initialTracks = []) {
    this.tracks = [...initialTracks];
    this.undoStack = new LIFOStack(50);
    this.redoStack = new LIFOStack(50);
  }

  // Adding track pushes inverse command REMOVE
  addTrack(track, index = this.tracks.length) {
    this.tracks.splice(index, 0, track);
    this.undoStack.push({ type: 'REMOVE', index, track });
    this.redoStack.clear(); // Clear redo history on new edit
  }

  undo() {
    if (this.undoStack.isEmpty()) return;
    const cmd = this.undoStack.pop();
    if (cmd.type === 'REMOVE') {
      const removed = this.tracks.splice(cmd.index, 1)[0];
      this.redoStack.push({ type: 'REINSERT', index: cmd.index, track: removed });
    } else if (cmd.type === 'REINSERT') {
      this.tracks.splice(cmd.index, 0, cmd.track);
      this.redoStack.push({ type: 'REMOVE', index: cmd.index });
    }
  }
}`
};

function openSourceCodeModal(dsKey = 'graph') {
  const codeDisplay = document.getElementById('modal-source-code');
  const codeTitle = document.getElementById('modal-source-title');
  const tabButtons = document.querySelectorAll('.code-tab-btn');

  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ds === dsKey);
  });

  const titles = {
    graph: 'DirectedGraph (Map of Sets Adjacency List)',
    heap: 'MaxHeap (Array-Backed Binary Heap + Index Map)',
    dll: 'DoublyLinkedList (Head, Tail, Current Pointers)',
    queue: 'FIFOQueue (Front & Rear Pointer Delivery)',
    stack: 'LIFOStack (Command Pattern Undo/Redo Engine)'
  };

  if (codeTitle) codeTitle.textContent = titles[dsKey] || 'Data Structure Source Code';
  if (codeDisplay) codeDisplay.textContent = SOURCE_SNIPPETS[dsKey] || '// Code snippet not found';

  openModal('modal-source');
}

// Copy source code to clipboard
window.handleCopySourceCode = () => {
  const codeDisplay = document.getElementById('modal-source-code');
  if (codeDisplay) {
    navigator.clipboard.writeText(codeDisplay.textContent).then(() => {
      const copyBtn = document.getElementById('btn-copy-code');
      if (copyBtn) {
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => copyBtn.textContent = '📋 Copy Code', 2000);
      }
    });
  }
};

window.handleSwitchCodeTab = (dsKey) => {
  openSourceCodeModal(dsKey);
};

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
