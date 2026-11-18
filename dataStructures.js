/**
 * ============================================================================
 * SPOTIFY DATA STRUCTURES EXPLORER
 * Custom Data Structures Implementation from Scratch (No External Libraries)
 * 
 * S.Y. B.Tech Computer Engineering - Activity 3
 * Zeal College of Engineering and Research, Pune
 * ============================================================================
 * 
 * Implemented Data Structures:
 * 1. DirectedGraph      -> Dual-Map Adjacency List for Follower/Friend Network
 * 2. MaxHeap            -> Array-backed Binary Max-Heap with Index Map for Algorithmic Feed
 * 3. DoublyLinkedList   -> Doubly Linked List with Node pointers for Playback Queue
 * 4. FIFOQueue          -> Linked FIFO Queue for Notification Alerts & Inbox
 * 5. LIFOStack          -> Bounded LIFO Stack for Playlist Undo/Redo Engine
 */

// ============================================================================
// 1. DIRECTED GRAPH (Follower & Social Network)
// ============================================================================
/**
 * DirectedGraph represents a social network graph where vertices are users/artists
 * and directed edges represent "User A follows User B".
 * 
 * Uses two hash maps of hash sets:
 * - following: Map<UserId, Set<UserId>>  (Outgoing edges: who A follows)
 * - followers: Map<UserId, Set<UserId>>  (Incoming edges: who follows A)
 * 
 * This dual-map design allows:
 * - O(1) average time check for "Does A follow B?"
 * - O(1) average time edge addition and removal in both directions
 * - O(min(deg(A), deg(B))) for mutual friends intersection
 * - Fast O(V + E) Breadth-First Search (BFS) for friend recommendations
 */
class DirectedGraph {
  constructor() {
    // Map<string, Set<string>>
    this.following = new Map();
    // Map<string, Set<string>>
    this.followers = new Map();
    // Vertex metadata (avatar color, type: 'artist' | 'user', subtitle)
    this.meta = new Map();
  }

  /**
   * Adds a new vertex (user or artist) to the social graph.
   * Time Complexity: O(1) avg
   * Space Complexity: O(1) aux
   */
  addVertex(id, type = 'user', subtitle = 'Listener') {
    let steps = 0;
    steps++; // Verification check
    if (!this.following.has(id)) {
      steps += 2;
      this.following.set(id, new Set());
      this.followers.set(id, new Set());
      this.meta.set(id, {
        id,
        type,
        subtitle,
        color: this._generateAvatarColor(id)
      });
      return { success: true, steps, message: `Created profile vertex for "${id}"` };
    }
    return { success: false, steps, message: `User "${id}" already exists in graph` };
  }

  /**
   * Removes a vertex and all its incoming and outgoing edges.
   * Time Complexity: O(deg(u) + deg_in(u))
   */
  removeVertex(id) {
    let steps = 0;
    if (!this.following.has(id)) return { success: false, steps: 1, message: 'User not found' };

    // Remove outgoing edges from followers of our followees
    const followees = this.following.get(id);
    for (const v of followees) {
      steps++;
      if (this.followers.has(v)) {
        this.followers.get(v).delete(id);
      }
    }

    // Remove incoming edges from users who follow id
    const followerList = this.followers.get(id);
    for (const u of followerList) {
      steps++;
      if (this.following.has(u)) {
        this.following.get(u).delete(id);
      }
    }

    this.following.delete(id);
    this.followers.delete(id);
    this.meta.delete(id);
    steps += 3;

    return { success: true, steps, message: `Removed user "${id}" and all associated connections` };
  }

  /**
   * Creates a directed edge: User u follows User v (u -> v).
   * Time Complexity: O(1) average hash set insertion
   */
  follow(u, v) {
    let steps = 0;
    steps += 2; // existence checks
    if (!this.following.has(u) || !this.following.has(v)) {
      return { success: false, steps, message: 'Both users must exist in graph' };
    }
    if (u === v) {
      return { success: false, steps, message: 'A user cannot follow themselves' };
    }

    steps++; // check existing follow
    if (this.following.get(u).has(v)) {
      return { success: false, steps, message: `"${u}" already follows "${v}"` };
    }

    steps += 2; // set additions in dual maps
    this.following.get(u).add(v);
    this.followers.get(v).add(u);

    return {
      success: true,
      steps,
      message: `Edge created: "${u}" is now following "${v}"`
    };
  }

  /**
   * Removes a directed edge: User u unfollows User v.
   * Time Complexity: O(1) average hash set deletion
   */
  unfollow(u, v) {
    let steps = 0;
    steps += 2;
    if (!this.following.has(u) || !this.following.has(v)) {
      return { success: false, steps, message: 'Both users must exist in graph' };
    }

    steps++;
    if (!this.following.get(u).has(v)) {
      return { success: false, steps, message: `"${u}" is not currently following "${v}"` };
    }

    steps += 2;
    this.following.get(u).delete(v);
    this.followers.get(v).delete(u);

    return {
      success: true,
      steps,
      message: `Edge deleted: "${u}" unfollowed "${v}"`
    };
  }

  /**
   * Instant check: Does User u follow User v?
   * Time Complexity: O(1) average
   */
  doesFollow(u, v) {
    let steps = 1;
    if (!this.following.has(u)) return { result: false, steps, message: `User "${u}" does not exist` };
    steps++;
    const follows = this.following.get(u).has(v);
    return {
      result: follows,
      steps,
      message: follows ? `Yes! "${u}" follows "${v}" (O(1) hash lookup)` : `No. "${u}" does NOT follow "${v}"`
    };
  }

  /**
   * Computes mutual following (accounts that both A and B follow).
   * Algorithmic Optimization: Iterates over the smaller set of following users.
   * Time Complexity: O(min(|following(A)|, |following(B)|))
   */
  getMutualFollowing(u, v) {
    let steps = 0;
    if (!this.following.has(u) || !this.following.has(v)) {
      return { mutual: [], steps: 1, smallerSetSize: 0, largerSetSize: 0 };
    }

    const setA = this.following.get(u);
    const setB = this.following.get(v);

    let smaller = setA;
    let larger = setB;
    let smallerName = u;

    steps++;
    if (setA.size > setB.size) {
      smaller = setB;
      larger = setA;
      smallerName = v;
    }

    const mutual = [];
    for (const friend of smaller) {
      steps++; // Hash set lookup in larger set O(1)
      if (larger.has(friend)) {
        mutual.push(friend);
      }
    }

    return {
      mutual,
      steps,
      smallerSetSize: smaller.size,
      largerSetSize: larger.size,
      smallerName,
      message: `Found ${mutual.length} mutual followee(s) scanning smaller set (${smallerName}: ${smaller.size} items) in ${steps} steps`
    };
  }

  /**
   * Breadth-First Search (BFS) for Friend & Artist Suggestions ("People You May Know").
   * Explores friends-of-friends up to maxDepth.
   * Time Complexity: O(V + E) bounded by depth
   */
  getFriendSuggestions(u, maxDepth = 2, limit = 5) {
    let steps = 0;
    if (!this.following.has(u)) {
      return { suggestions: [], steps: 1 };
    }

    const visited = new Set([u]);
    // Queue stores: [userId, currentDepth]
    const queue = [[u, 0]];
    const candidateCounts = new Map(); // candidateId -> count of mutual friend bridges
    const candidateBridges = new Map(); // candidateId -> Array of bridge user names

    steps++; // Init
    while (queue.length > 0) {
      steps++;
      const [curr, depth] = queue.shift();

      if (depth >= maxDepth) continue;

      const currFollowing = this.following.get(curr) || new Set();
      for (const nextUser of currFollowing) {
        steps++;
        if (nextUser === u) continue;

        // If at depth 1, nextUser is a friend of curr (curr is a direct friend of u).
        // If u does not already follow nextUser, nextUser is a strong candidate!
        if (!this.following.get(u).has(nextUser) && nextUser !== u) {
          const count = (candidateCounts.get(nextUser) || 0) + 1;
          candidateCounts.set(nextUser, count);

          if (!candidateBridges.has(nextUser)) {
            candidateBridges.set(nextUser, []);
          }
          if (curr !== u && !candidateBridges.get(nextUser).includes(curr)) {
            candidateBridges.get(nextUser).push(curr);
          }
        }

        if (!visited.has(nextUser)) {
          visited.add(nextUser);
          queue.push([nextUser, depth + 1]);
        }
      }
    }

    // Rank candidates by number of mutual friend bridges
    const sortedCandidates = Array.from(candidateCounts.entries())
      .map(([userId, mutualScore]) => ({
        userId,
        score: mutualScore,
        bridges: candidateBridges.get(userId) || [],
        meta: this.meta.get(userId) || { type: 'user', subtitle: 'Suggested Listener' }
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return {
      suggestions: sortedCandidates,
      steps,
      message: `BFS explored ${visited.size} nodes across depth ${maxDepth} in ${steps} graph step operations`
    };
  }

  getVertices() {
    return Array.from(this.following.keys());
  }

  getFollowingList(u) {
    return Array.from(this.following.get(u) || []);
  }

  getFollowersList(u) {
    return Array.from(this.followers.get(u) || []);
  }

  _generateAvatarColor(name) {
    const colors = [
      '#1DB954', '#1E88E5', '#E53935', '#8E24AA', '#FB8C00',
      '#00ACC1', '#43A047', '#D81B60', '#3949AB', '#00897B'
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }
}

// ============================================================================
// 2. MAX-HEAP (Algorithmic Home Feed Ranking)
// ============================================================================
/**
 * Binary Max-Heap implementation where the highest relevance track is at index 0 (Root).
 * Maintains a hash map of item ID -> array index, allowing O(log n) dynamic updates
 * when user likes/boosts a track in-place!
 * 
 * Array layout:
 * - Parent: Math.floor((i - 1) / 2)
 * - Left Child: 2 * i + 1
 * - Right Child: 2 * i + 2
 */
class MaxHeap {
  constructor() {
    this.heap = [];
    // Map<trackId, indexInArray> for O(1) index lookup during score updates
    this.indexMap = new Map();
    // Metric telemetry for comparison analysis
    this.lastStats = {
      operation: 'INITIALIZE',
      comparisons: 0,
      swaps: 0,
      timeMs: 0
    };
  }

  parent(i) {
    return Math.floor((i - 1) / 2);
  }

  left(i) {
    return 2 * i + 1;
  }

  right(i) {
    return 2 * i + 2;
  }

  _swap(i, j) {
    this.lastStats.swaps++;
    const temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;

    // Keep index map synchronized in O(1)
    this.indexMap.set(this.heap[i].id, i);
    this.indexMap.set(this.heap[j].id, j);
  }

  /**
   * Sift-Up restores Max-Heap invariant when a node's score increases.
   * Moves element up until parent >= current.
   * Time Complexity: O(log n)
   */
  siftUp(i) {
    let comparisons = 0;
    let swaps = 0;

    while (i > 0) {
      const p = this.parent(i);
      comparisons++;
      if (this.heap[i].score > this.heap[p].score) {
        swaps++;
        this._swap(i, p);
        i = p;
      } else {
        break;
      }
    }

    this.lastStats.comparisons += comparisons;
    return { comparisons, swaps };
  }

  /**
   * Sift-Down restores Max-Heap invariant when a node's score decreases or root is replaced.
   * Moves element down until parent >= children.
   * Time Complexity: O(log n)
   */
  siftDown(i) {
    let comparisons = 0;
    let swaps = 0;
    const n = this.heap.length;

    while (this.left(i) < n) {
      let maxIdx = i;
      const l = this.left(i);
      const r = this.right(i);

      comparisons++;
      if (this.heap[l].score > this.heap[maxIdx].score) {
        maxIdx = l;
      }

      if (r < n) {
        comparisons++;
        if (this.heap[r].score > this.heap[maxIdx].score) {
          maxIdx = r;
        }
      }

      if (maxIdx !== i) {
        swaps++;
        this._swap(i, maxIdx);
        i = maxIdx;
      } else {
        break;
      }
    }

    this.lastStats.comparisons += comparisons;
    return { comparisons, swaps };
  }

  /**
   * Inserts a new track into the MaxHeap.
   * Time Complexity: O(log n)
   */
  insert(track) {
    const t0 = performance.now();
    this.lastStats = { operation: `INSERT (${track.title})`, comparisons: 0, swaps: 0, timeMs: 0 };

    this.heap.push(track);
    const newIdx = this.heap.length - 1;
    this.indexMap.set(track.id, newIdx);

    const { comparisons, swaps } = this.siftUp(newIdx);
    this.lastStats.timeMs = +(performance.now() - t0).toFixed(3);

    return {
      success: true,
      comparisons,
      swaps,
      timeMs: this.lastStats.timeMs,
      message: `Inserted "${track.title}" (Score: ${track.score}) at index ${newIdx}, siftUp used ${comparisons} comparisons & ${swaps} swaps`
    };
  }

  /**
   * Extracts the highest priority track from the root.
   * Time Complexity: O(log n)
   */
  extractMax() {
    if (this.heap.length === 0) return null;
    const t0 = performance.now();
    this.lastStats = { operation: 'EXTRACT_MAX', comparisons: 0, swaps: 0, timeMs: 0 };

    const max = this.heap[0];
    this.indexMap.delete(max.id);

    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.indexMap.set(last.id, 0);
      this.siftDown(0);
    }

    this.lastStats.timeMs = +(performance.now() - t0).toFixed(3);
    return max;
  }

  /**
   * Returns root track without removing it.
   * Time Complexity: O(1)
   */
  peek() {
    return this.heap.length > 0 ? this.heap[0] : null;
  }

  /**
   * Updates a track's score in-place using O(1) index map lookup, followed by siftUp or siftDown.
   * Time Complexity: O(log n)
   */
  updateScore(id, deltaScore) {
    const t0 = performance.now();
    this.lastStats = { operation: `UPDATE_SCORE`, comparisons: 0, swaps: 0, timeMs: 0 };

    if (!this.indexMap.has(id)) {
      return { success: false, message: 'Track not found in heap' };
    }

    const idx = this.indexMap.get(id);
    const track = this.heap[idx];
    const oldScore = track.score;
    const newScore = Math.max(0.01, Math.min(1.00, +(track.score + deltaScore).toFixed(2)));
    track.score = newScore;

    let res = { comparisons: 0, swaps: 0 };
    if (newScore > oldScore) {
      res = this.siftUp(idx);
    } else if (newScore < oldScore) {
      res = this.siftDown(idx);
    }

    this.lastStats.timeMs = +(performance.now() - t0).toFixed(3);
    return {
      success: true,
      track,
      oldScore,
      newScore,
      comparisons: res.comparisons,
      swaps: res.swaps,
      timeMs: this.lastStats.timeMs,
      message: `Updated "${track.title}" score from ${oldScore} -> ${newScore} in O(log n) with ${res.comparisons} comparisons`
    };
  }

  /**
   * Builds heap from an arbitrary array of items (Floyd's bottom-up algorithm).
   * Time Complexity: O(n) linear time!
   */
  buildHeap(items) {
    const t0 = performance.now();
    this.heap = items.map(item => ({ ...item }));
    this.indexMap.clear();

    for (let i = 0; i < this.heap.length; i++) {
      this.indexMap.set(this.heap[i].id, i);
    }

    this.lastStats = { operation: 'BUILD_HEAP', comparisons: 0, swaps: 0, timeMs: 0 };

    // Start from lowest non-leaf node down to root
    const startIndex = Math.floor(this.heap.length / 2) - 1;
    for (let i = startIndex; i >= 0; i--) {
      this.siftDown(i);
    }

    this.lastStats.timeMs = +(performance.now() - t0).toFixed(3);
    return {
      size: this.heap.length,
      comparisons: this.lastStats.comparisons,
      swaps: this.lastStats.swaps,
      timeMs: this.lastStats.timeMs
    };
  }

  /**
   * Extracts top K elements non-destructively to inspect or showcase the algorithmic feed.
   * Time Complexity: O(K log n)
   */
  getTopK(k) {
    const t0 = performance.now();
    // Clone heap array and index map
    const tempHeap = new MaxHeap();
    tempHeap.buildHeap(this.heap);

    const topK = [];
    const count = Math.min(k, tempHeap.size());
    let totalComparisons = tempHeap.lastStats.comparisons; // buildHeap comparisons

    for (let i = 0; i < count; i++) {
      const max = tempHeap.extractMax();
      if (max) {
        topK.push(max);
        totalComparisons += tempHeap.lastStats.comparisons;
      }
    }

    const timeMs = +(performance.now() - t0).toFixed(3);
    const n = this.heap.length;
    // Estimated comparisons for standard quicksort/mergesort O(n log2 n)
    const fullSortComparisons = Math.round(n * Math.log2(n || 1));

    return {
      topK,
      k: count,
      heapComparisons: totalComparisons,
      fullSortComparisons,
      savingsPct: fullSortComparisons > 0 ? Math.round(((fullSortComparisons - totalComparisons) / fullSortComparisons) * 100) : 0,
      timeMs
    };
  }

  size() {
    return this.heap.length;
  }

  toArray() {
    return this.heap.map((track, idx) => ({
      index: idx,
      ...track,
      isRoot: idx === 0,
      parentIndex: idx > 0 ? this.parent(idx) : null,
      leftChildIndex: this.left(idx) < this.heap.length ? this.left(idx) : null,
      rightChildIndex: this.right(idx) < this.heap.length ? this.right(idx) : null
    }));
  }
}

// ============================================================================
// 3. DOUBLY LINKED LIST (Spotify Playback Queue)
// ============================================================================
/**
 * TrackNode represents a single song node in the playback queue with bidirectional links.
 */
class TrackNode {
  constructor(track) {
    this.track = track;
    this.prev = null;
    this.next = null;
    this.id = track.id || `node_${Math.random().toString(36).substr(2, 9)}`;
  }
}

/**
 * DoublyLinkedList maintains head, tail, and current pointers for continuous audio playback.
 * 
 * Guarantees:
 * - O(1) Next Track (current = current.next)
 * - O(1) Previous Track (current = current.prev)
 * - O(1) "Play Next" (insert right after current pointer)
 * - O(1) "Add to End of Queue" (insert at tail pointer)
 * - O(1) Remove any targeted node via direct pointer manipulation
 */
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
    this.length = 0;
  }

  /**
   * Appends a new track at the tail of the playback list.
   * Time Complexity: O(1)
   */
  append(track) {
    let steps = 0;
    const newNode = new TrackNode(track);
    steps++;

    if (!this.head) {
      steps += 3;
      this.head = newNode;
      this.tail = newNode;
      this.current = newNode;
    } else {
      steps += 4;
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.length++;
    return {
      node: newNode,
      steps,
      message: `Appended "${track.title}" to queue tail in O(1)`
    };
  }

  /**
   * Inserts a track right after the current playing track ("Play Next" feature).
   * Time Complexity: O(1)
   */
  insertAfterCurrent(track) {
    let steps = 0;
    if (!this.current || this.current === this.tail) {
      return this.append(track);
    }

    const newNode = new TrackNode(track);
    steps += 4; // pointer relinking
    newNode.next = this.current.next;
    newNode.prev = this.current;
    this.current.next.prev = newNode;
    this.current.next = newNode;

    this.length++;
    return {
      node: newNode,
      steps,
      message: `Inserted "${track.title}" as Next Up immediately after current playing track in O(1)`
    };
  }

  /**
   * Advances the playback pointer to the next track.
   * Time Complexity: O(1)
   */
  next() {
    let steps = 1;
    if (this.current && this.current.next) {
      steps++;
      this.current = this.current.next;
      return { success: true, current: this.current, steps, message: `Advanced current pointer to next node: "${this.current.track.title}"` };
    }
    return { success: false, current: this.current, steps, message: 'Reached end of play queue' };
  }

  /**
   * Moves playback pointer back to previous track.
   * Time Complexity: O(1)
   */
  prev() {
    let steps = 1;
    if (this.current && this.current.prev) {
      steps++;
      this.current = this.current.prev;
      return { success: true, current: this.current, steps, message: `Moved current pointer to previous node: "${this.current.track.title}"` };
    }
    return { success: false, current: this.current, steps, message: 'Already at head of play queue' };
  }

  /**
   * Sets the current pointer directly to a specific node.
   * Time Complexity: O(1)
   */
  setCurrent(node) {
    if (node) {
      this.current = node;
      return { success: true, current: this.current, steps: 1, message: `Now playing "${node.track.title}"` };
    }
    return { success: false, steps: 1 };
  }

  /**
   * Removes a node by direct pointer relinking.
   * Time Complexity: O(1)
   */
  removeNode(node) {
    let steps = 0;
    if (!node) return { success: false, steps: 0 };

    steps += 2;
    if (node.prev) {
      node.prev.next = node.next;
    } else {
      this.head = node.next;
    }

    if (node.next) {
      node.next.prev = node.prev;
    } else {
      this.tail = node.prev;
    }

    // If removing the currently playing node, advance current to next (or prev, or null)
    if (this.current === node) {
      steps++;
      this.current = node.next || node.prev || null;
    }

    this.length--;
    return {
      success: true,
      removedTrack: node.track,
      steps,
      message: `Unlinked and removed "${node.track.title}" from DoublyLinkedList in O(1)`
    };
  }

  /**
   * Serializes the DLL into an array for UI visual rendering.
   */
  toArray() {
    const list = [];
    let curr = this.head;
    let idx = 0;

    while (curr) {
      list.push({
        index: idx,
        node: curr,
        track: curr.track,
        isHead: curr === this.head,
        isTail: curr === this.tail,
        isCurrent: curr === this.current,
        hasPrev: curr.prev !== null,
        hasNext: curr.next !== null
      });
      curr = curr.next;
      idx++;
    }

    return list;
  }
}

// ============================================================================
// 4. FIFO QUEUE (Notification & Alert System)
// ============================================================================
/**
 * Linked node for FIFO Queue.
 */
class QueueNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

/**
 * Pure linked FIFO Queue with front and rear pointers.
 * Ensures strict First-In-First-Out ordering for real-time notification alerts.
 * 
 * Operations:
 * - enqueue(item): O(1) at rear
 * - dequeue(): O(1) from front
 * - peek(): O(1)
 */
class FIFOQueue {
  constructor() {
    this.front = null;
    this.rear = null;
    this.length = 0;
    this.unreadCount = 0;
  }

  /**
   * Enqueues an incoming notification at the rear.
   * Time Complexity: O(1)
   */
  enqueue(item) {
    let steps = 0;
    const newNode = new QueueNode({
      ...item,
      id: item.id || `notif_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      timestamp: item.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    });
    steps++;

    if (!this.rear) {
      steps += 2;
      this.front = newNode;
      this.rear = newNode;
    } else {
      steps += 2;
      this.rear.next = newNode;
      this.rear = newNode;
    }

    this.length++;
    this.unreadCount++;

    return {
      item: newNode.data,
      steps,
      unreadCount: this.unreadCount,
      message: `Enqueued alert at rear pointer in O(1). Unread alerts: ${this.unreadCount}`
    };
  }

  /**
   * Dequeues the oldest notification from the front pointer.
   * Time Complexity: O(1)
   */
  dequeue() {
    let steps = 0;
    if (!this.front) {
      return { item: null, steps: 1, message: 'Notification queue is empty' };
    }

    steps++;
    const dequeuedItem = this.front.data;
    this.front = this.front.next;

    if (!this.front) {
      this.rear = null;
    }

    this.length--;
    if (this.unreadCount > 0) this.unreadCount--;

    return {
      item: dequeuedItem,
      steps: steps + 2,
      unreadCount: this.unreadCount,
      message: `Dequeued oldest alert from front pointer in O(1): "${dequeuedItem.title}"`
    };
  }

  /**
   * Resets unread counter when user opens inbox.
   * Time Complexity: O(1)
   */
  markAllRead() {
    const prev = this.unreadCount;
    this.unreadCount = 0;
    return { readCount: prev, steps: 1, message: `Marked all ${prev} notifications as read in O(1)` };
  }

  peek() {
    return this.front ? this.front.data : null;
  }

  isEmpty() {
    return this.length === 0;
  }

  toArray() {
    const list = [];
    let curr = this.front;
    let idx = 0;
    while (curr) {
      list.push({
        index: idx,
        isFront: curr === this.front,
        isRear: curr === this.rear,
        data: curr.data
      });
      curr = curr.next;
      idx++;
    }
    return list;
  }
}

// ============================================================================
// 5. LIFO STACK (Playlist Editor with Undo/Redo Engine)
// ============================================================================
/**
 * Bounded LIFO Stack capped at capacity (e.g., 50 commands) for memory safety.
 * Stores compact inverse command objects to achieve O(1) time and O(1) auxiliary space per edit.
 * 
 * Command specifications:
 * - ADD: Inverse is { type: 'REMOVE', index }
 * - REMOVE: Inverse is { type: 'REINSERT', track, index }
 * - MOVE: Inverse is { type: 'MOVE', fromIndex: toIndex, toIndex: fromIndex }
 */
class LIFOStack {
  constructor(capacity = 50) {
    this.items = [];
    this.capacity = capacity;
  }

  /**
   * Pushes command onto stack in O(1). Drops oldest if capacity exceeded.
   */
  push(command) {
    let steps = 1;
    if (this.items.length >= this.capacity) {
      steps++;
      this.items.shift(); // Evict oldest
    }
    this.items.push(command);
    return { steps, size: this.items.length };
  }

  /**
   * Pops top command from stack in O(1).
   */
  pop() {
    if (this.isEmpty()) return null;
    return this.items.pop();
  }

  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  clear() {
    this.items = [];
    return { steps: 1 };
  }

  toArray() {
    // Returns array formatted from TOP (index items.length - 1) to BOTTOM
    return this.items.slice().reverse().map((cmd, i) => ({
      stackIndex: this.items.length - 1 - i,
      isTop: i === 0,
      command: cmd
    }));
  }
}

/**
 * PlaylistManager manages the active playlist and coordinates undo/redo stacks.
 */
class PlaylistManager {
  constructor(initialTracks = []) {
    this.tracks = [...initialTracks];
    this.undoStack = new LIFOStack(50);
    this.redoStack = new LIFOStack(50);
    this.lastActionStats = { operation: 'INIT', steps: 0, timeMs: 0 };
  }

  /**
   * Adds a track to the playlist at specified index (or end).
   * Pushes inverse command { type: 'REMOVE', index } onto undoStack.
   */
  addTrack(track, index = this.tracks.length, isUserAction = true) {
    const t0 = performance.now();
    let steps = 1;
    const insertIdx = Math.max(0, Math.min(index, this.tracks.length));
    this.tracks.splice(insertIdx, 0, track);
    steps++;

    if (isUserAction) {
      // Inverse of adding at insertIdx is removing at insertIdx
      this.undoStack.push({
        type: 'REMOVE',
        index: insertIdx,
        description: `Added "${track.title}"`,
        trackName: track.title,
        timestamp: new Date().toLocaleTimeString()
      });
      // Branching edit clears the redo stack!
      this.redoStack.clear();
      steps += 2;
    }

    this.lastActionStats = {
      operation: `ADD_TRACK ("${track.title}")`,
      steps,
      timeMs: +(performance.now() - t0).toFixed(3)
    };

    return {
      success: true,
      index: insertIdx,
      track,
      steps,
      message: `Added "${track.title}" at position #${insertIdx + 1}. Pushed inverse REMOVE command to Undo Stack.`
    };
  }

  /**
   * Removes track at specified index.
   * Pushes inverse command { type: 'REINSERT', track, index } onto undoStack.
   */
  removeTrack(index, isUserAction = true) {
    const t0 = performance.now();
    let steps = 1;
    if (index < 0 || index >= this.tracks.length) {
      return { success: false, message: 'Invalid index' };
    }

    const removedTrack = this.tracks.splice(index, 1)[0];
    steps++;

    if (isUserAction) {
      // Inverse of removing at index is reinserting that exact track at that index
      this.undoStack.push({
        type: 'REINSERT',
        track: removedTrack,
        index,
        description: `Removed "${removedTrack.title}"`,
        trackName: removedTrack.title,
        timestamp: new Date().toLocaleTimeString()
      });
      this.redoStack.clear();
      steps += 2;
    }

    this.lastActionStats = {
      operation: `REMOVE_TRACK ("${removedTrack.title}")`,
      steps,
      timeMs: +(performance.now() - t0).toFixed(3)
    };

    return {
      success: true,
      track: removedTrack,
      index,
      steps,
      message: `Removed "${removedTrack.title}" from #${index + 1}. Pushed inverse REINSERT command to Undo Stack.`
    };
  }

  /**
   * Moves a track from fromIndex to toIndex (e.g., Move Up / Move Down).
   * Pushes inverse command { type: 'MOVE', fromIndex: toIndex, toIndex: fromIndex } onto undoStack.
   */
  moveTrack(fromIndex, toIndex, isUserAction = true) {
    const t0 = performance.now();
    let steps = 1;
    if (fromIndex < 0 || fromIndex >= this.tracks.length || toIndex < 0 || toIndex >= this.tracks.length) {
      return { success: false, message: 'Invalid move boundaries' };
    }

    const track = this.tracks.splice(fromIndex, 1)[0];
    this.tracks.splice(toIndex, 0, track);
    steps += 2;

    if (isUserAction) {
      this.undoStack.push({
        type: 'MOVE',
        fromIndex: toIndex, // Inverse moves it back!
        toIndex: fromIndex,
        trackName: track.title,
        description: `Moved "${track.title}" from #${fromIndex + 1} to #${toIndex + 1}`,
        timestamp: new Date().toLocaleTimeString()
      });
      this.redoStack.clear();
      steps += 2;
    }

    this.lastActionStats = {
      operation: `MOVE_TRACK`,
      steps,
      timeMs: +(performance.now() - t0).toFixed(3)
    };

    return {
      success: true,
      steps,
      message: `Shifted "${track.title}" from #${fromIndex + 1} -> #${toIndex + 1}. Pushed inverse MOVE to Undo Stack.`
    };
  }

  /**
   * Rollback the top action from undoStack and push forward command onto redoStack.
   * Time Complexity: O(1) stack pop & push
   */
  undo() {
    const t0 = performance.now();
    let steps = 1;
    if (this.undoStack.isEmpty()) {
      return { success: false, message: 'Nothing to undo (Undo Stack is empty)' };
    }

    const cmd = this.undoStack.pop();
    steps++;

    // Compute forward command for redo stack
    let redoCmd = null;

    if (cmd.type === 'REMOVE') {
      // cmd was inverse of ADD -> we remove what was added
      const removed = this.tracks.splice(cmd.index, 1)[0];
      redoCmd = {
        type: 'REINSERT',
        track: removed,
        index: cmd.index,
        trackName: removed ? removed.title : cmd.trackName,
        description: `Re-add "${cmd.trackName}"`,
        timestamp: new Date().toLocaleTimeString()
      };
      steps += 2;
    } else if (cmd.type === 'REINSERT') {
      // cmd was inverse of REMOVE -> we reinsert the removed track
      this.tracks.splice(cmd.index, 0, cmd.track);
      redoCmd = {
        type: 'REMOVE',
        index: cmd.index,
        trackName: cmd.track.title,
        description: `Re-remove "${cmd.track.title}"`,
        timestamp: new Date().toLocaleTimeString()
      };
      steps += 2;
    } else if (cmd.type === 'MOVE') {
      // Move back to original place
      const track = this.tracks.splice(cmd.fromIndex, 1)[0];
      this.tracks.splice(cmd.toIndex, 0, track);
      redoCmd = {
        type: 'MOVE',
        fromIndex: cmd.toIndex,
        toIndex: cmd.fromIndex,
        trackName: track.title,
        description: `Re-move "${track.title}"`,
        timestamp: new Date().toLocaleTimeString()
      };
      steps += 2;
    }

    if (redoCmd) {
      this.redoStack.push(redoCmd);
      steps++;
    }

    this.lastActionStats = {
      operation: `UNDO (${cmd.type})`,
      steps,
      timeMs: +(performance.now() - t0).toFixed(3)
    };

    return {
      success: true,
      commandExecuted: cmd,
      steps,
      message: `Undid "${cmd.description}". Transferred state to Redo Stack in O(1).`
    };
  }

  /**
   * Reapply top action from redoStack and push inverse back onto undoStack.
   * Time Complexity: O(1) stack pop & push
   */
  redo() {
    const t0 = performance.now();
    let steps = 1;
    if (this.redoStack.isEmpty()) {
      return { success: false, message: 'Nothing to redo (Redo Stack is empty)' };
    }

    const cmd = this.redoStack.pop();
    steps++;

    let undoCmd = null;

    if (cmd.type === 'REINSERT') {
      this.tracks.splice(cmd.index, 0, cmd.track);
      undoCmd = {
        type: 'REMOVE',
        index: cmd.index,
        trackName: cmd.track.title,
        description: `Remove "${cmd.track.title}"`,
        timestamp: new Date().toLocaleTimeString()
      };
      steps += 2;
    } else if (cmd.type === 'REMOVE') {
      const removed = this.tracks.splice(cmd.index, 1)[0];
      undoCmd = {
        type: 'REINSERT',
        track: removed,
        index: cmd.index,
        trackName: removed ? removed.title : cmd.trackName,
        description: `Reinsert "${cmd.trackName}"`,
        timestamp: new Date().toLocaleTimeString()
      };
      steps += 2;
    } else if (cmd.type === 'MOVE') {
      const track = this.tracks.splice(cmd.fromIndex, 1)[0];
      this.tracks.splice(cmd.toIndex, 0, track);
      undoCmd = {
        type: 'MOVE',
        fromIndex: cmd.toIndex,
        toIndex: cmd.fromIndex,
        trackName: track.title,
        description: `Move "${track.title}"`,
        timestamp: new Date().toLocaleTimeString()
      };
      steps += 2;
    }

    if (undoCmd) {
      this.undoStack.push(undoCmd);
      steps++;
    }

    this.lastActionStats = {
      operation: `REDO (${cmd.type})`,
      steps,
      timeMs: +(performance.now() - t0).toFixed(3)
    };

    return {
      success: true,
      commandExecuted: cmd,
      steps,
      message: `Redid "${cmd.description}". Returned state to Undo Stack in O(1).`
    };
  }

  getTracks() {
    return this.tracks;
  }
}

// Attach all data structures to global window object for app.js and modal inspector
if (typeof window !== 'undefined') {
  window.DirectedGraph = DirectedGraph;
  window.MaxHeap = MaxHeap;
  window.TrackNode = TrackNode;
  window.DoublyLinkedList = DoublyLinkedList;
  window.QueueNode = QueueNode;
  window.FIFOQueue = FIFOQueue;
  window.LIFOStack = LIFOStack;
  window.PlaylistManager = PlaylistManager;
}
