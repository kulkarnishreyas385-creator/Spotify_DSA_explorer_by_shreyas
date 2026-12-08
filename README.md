# Spotify Data Structures Explorer

An interactive, Spotify-themed web application that demonstrates core Data Structures and Algorithms in action alongside a fully functional HTML5 Audio music player.

Developed for **Data Structures Activity 3** — **S.Y. B.Tech Computer Engineering**, **Zeal College of Engineering and Research, Pune**.

---

## Features

### 1. Real HTML5 Audio Music Player
- **Sticky Now Playing Bar**: Play, Pause, Next, Previous, Shuffle, Repeat (`Off` → `Repeat All` → `Repeat One`), interactive Seek bar, Volume slider, and Mute toggle.
- **Auto-Advance & Metadata Sync**: Reads real MP3 durations via `loadedmetadata`, updates live playback progress, and automatically advances to the next track when a song finishes.
- **Album Artwork**: Displays extracted album covers from `assets/covers/` with an automatic SVG fallback (`assets/covers/default-cover.svg`).
- **Graceful Error Handling**: Handles missing audio files, blocked playback, unlinked custom entries, and broken artwork without interrupting the UI.

### 2. Five Live Data Structure Modules & Visualizers
| Tab | Feature | Data Structure (`dataStructures.js`) | Key Operations & Complexity |
| :--- | :--- | :--- | :--- |
| **1. Social Graph** | Follower & Friend Network | `DirectedGraph` (Dual `Map` of `Set`s) | `follow` / `unfollow` / `doesFollow`: **O(1)** avg, `getMutualFollowing`: **O(min(dA, dB))**, BFS Suggestions: **O(V + E)** |
| **2. Home Feed** | Algorithmic Track Ranking | `MaxHeap` + `indexMap` | `buildHeap`: **O(n)**, `peek`: **O(1)**, `insert` / `updateScore` / `extractMax`: **O(log n)**, `getTopK`: **O(K log n)** |
| **3. Play Queue & Alerts** | Continuous Audio Queue & Inbox | `DoublyLinkedList` & `FIFOQueue` | `next` / `prev` / `insertAfterCurrent` / `append` / `removeNode`: **O(1)**, `enqueue` / `dequeue`: **O(1)** |
| **4. Playlist Editor** | Undo / Redo Command History | Dual bounded `LIFOStack` (cap 50) | `push` / `pop` / `undo` / `redo` via inverse commands: **O(1)** time & auxiliary space per edit |
| **5. Architecture & Big-O** | System Topology & Analysis | Master Big-O Matrix & Case Studies | 4-layer architecture overview and production bottleneck case studies |

### 3. Synchronized Cross-Module Controls
- Play any track directly from **Home Feed (Max-Heap)** or **Playlist Editor (Undo/Redo)** to synchronize `DoublyLinkedList.current` and start real audio playback.
- Add catalog MP3s or custom tracks to the **Max-Heap**, **Doubly Linked List Queue**, or **Playlist** using the built-in quick-fill library pickers.
- Inspect live operation logs, step counts, comparison savings, and the underlying source code via the built-in **View DS Source Code** modal.
- Keyboard shortcuts: `Ctrl+Z` (Undo), `Ctrl+Y` / `Ctrl+Shift+Z` (Redo), and `Space` (Play/Pause when outside form inputs).

---

## Audio Catalog (`assets/songs/`)

Built as a static catalog (`SONG_CATALOG` in `app.js`) using relative paths for zero-config static and Vercel hosting:

| Track Title | Artist | Album | File |
| :--- | :--- | :--- | :--- |
| **Kesariya** | Arijit Singh | Brahmāstra | `assets/songs/Kesariya - PagaliWorld.mp3` |
| **Apna Bana Le** | Arijit Singh, Sachin-Jigar | Bhediya | `assets/songs/Apna Bana Le - Bhediya (128 kbps).mp3` |
| **Ilahi** | Pritam, Arijit Singh | Yeh Jawaani Hai Deewani | `assets/songs/Ilahi Yeh Jawaani Hai Deewani 128 Kbps.mp3` |
| **For A Reason** | Karan Aujla | P-POP CULTURE | `assets/songs/For A Reason - Karan Aujla.mp3` |
| **Softly** | Karan Aujla, Ikky | Making Memories | `assets/songs/Softly Making Memories 128 Kbps.mp3` |
| **Swaye Shri Ramprabhu Aikati** | Sudhir Phadke | Swaye Shri Ramprabhu Aikati | `assets/songs/Swaye Shri Ramprabhu Aikati.mp3` |

---

## Project Structure

```text
.
├── index.html            # Application layout, 5 workspace tabs, modals, and Now Playing bar
├── style.css             # Spotify-inspired dark theme (#121212 / #181818 / #1DB954) & responsive styles
├── dataStructures.js     # Pure ES6+ implementations of all 5 data structures from scratch
├── app.js                # Static song catalog, HTML5 Audio engine, UI renderers, and event handlers
└── assets/
    ├── covers/           # Extracted album artwork & default SVG fallback
    └── songs/            # Local MP3 audio files
```

---

## Getting Started

### Run Locally
Because the app uses relative paths for MP3s and cover images, serve the folder over a local HTTP server (rather than `file://`):

```bash
# Using Node.js
npx serve .

# Or using Python 3
python -m http.server 8080
```

Then open the displayed `http://localhost:...` URL in your browser.

### Deploy to Vercel
This is a zero-build static site (pure HTML, CSS, and Vanilla JS):
1. Import the GitHub repository (`Spotify_DSA_explorer_by_shreyas`) in Vercel.
2. Leave **Framework Preset** as `Other` and **Build Command** empty.
3. Set **Output Directory** to `.` (root) and click **Deploy**.

---

## Team Members
**Zeal College of Engineering and Research, Pune** — *S.Y. B.Tech Computer Engineering (Data Structures Activity 3)*

- Yash Salunke
- Atharv Dagade
- Prajyot Jumde
- Tanmay Chandak
- Atharv Bodke
- Sangameshwar Patil
- Paras Hiradeve
- Sarvesh Bhadre
- Shreyas Kulkarni
- Rohan Dhaygude
