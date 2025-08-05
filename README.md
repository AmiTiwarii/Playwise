# 🎵 PlayWise Backend

Enterprise-grade Node.js backend for PlayWise music playlist management platform, built with core data structures and advanced algorithms.

## 🏗️ Architecture Overview

PlayWise Backend is designed with **scalability**, **performance**, and **maintainability** in mind. It implements core computer science data structures to provide efficient operations for music playlist management.

### 🧠 Core Data Structures

| Data Structure | Use Case | Time Complexity | Implementation |
|---|---|---|---|
| **Doubly Linked List** | Playlist Management | O(1) insert/delete at ends | `src/services/DoublyLinkedList.js` |
| **Stack** | Playback History | O(1) push/pop operations | `src/services/Stack.js` |
| **Binary Search Tree** | Song Rating System | O(log n) search by rating | `src/services/BinarySearchTree.js` |
| **HashMap** | Instant Song Lookup | O(1) average lookup time | `src/services/HashMap.js` |
| **Queue** | Mini Player Buffer | O(1) enqueue/dequeue | `src/services/Queue.js` |

### 🔧 Sorting Algorithms

- **Merge Sort**: Guaranteed O(n log n), stable sorting
- **Quick Sort**: Average O(n log n), in-place sorting  
- **Native Sort**: Browser-optimized Timsort implementation
- **Performance Comparison**: Real-time algorithm benchmarking

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd playwise-backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start development server
npm run dev

# Start production server
npm start
\`\`\`

### Environment Variables

\`\`\`env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
\`\`\`

## 📚 API Documentation

### Base URL
\`\`\`
http://localhost:5000/api
\`\`\`

### 🎵 Playlist Engine (Doubly Linked List)

\`\`\`bash
# Get entire playlist
GET /playlist

# Add song to playlist
POST /playlist/add
{
  "song": {
    "title": "Song Title",
    "artist": "Artist Name",
    "duration": 240,
    "rating": 4
  },
  "position": 0  // Optional: specific position
}

# Remove song at index
DELETE /playlist/:index

# Move song between positions
POST /playlist/move
{
  "fromIndex": 2,
  "toIndex": 5
}

# Reverse entire playlist
POST /playlist/reverse

# Merge two playlists alternately
POST /playlist/merge-alternate
{
  "playlist2": [/* array of songs */]
}

# Get playlist statistics
GET /playlist/stats
\`\`\`

### 📚 Playback History (Stack)

\`\`\`bash
# Get playback history
GET /history?limit=20

# Add song to history (simulate play)
POST /history/play
{
  "song": {
    "id": "song-id",
    "title": "Song Title",
    "artist": "Artist Name"
  }
}

# Undo last play (pop from stack)
POST /history/undo

# Get recent plays
GET /history/recent?count=10

# Get history statistics
GET /history/stats
\`\`\`

### ⭐ Song Rating Tree (BST)

\`\`\`bash
# Add song with rating
POST /ratings/add
{
  "song": {
    "title": "Song Title",
    "artist": "Artist Name"
  },
  "rating": 4
}

# Get songs by specific rating
GET /ratings/:rating

# Get songs by rating range
GET /ratings/range?min=3&max=5

# Delete song by ID
DELETE /ratings/:id

# Get top rated songs
GET /ratings/top?limit=10

# Update song rating
PUT /ratings/:id
{
  "rating": 5
}
\`\`\`

### 🔍 Instant Lookup (HashMap)

\`\`\`bash
# Lookup song by ID, title, or artist
GET /lookup/:query

# Search by partial title
GET /lookup/search/title?q=song%20name&limit=20

# Search by artist
GET /lookup/search/artist?q=artist%20name&limit=20

# Advanced search
GET /lookup/search/advanced?title=song&artist=artist&minRating=3

# Get search suggestions
GET /lookup/suggestions?q=query&type=title&limit=10

# Sync with playlist
POST /lookup/sync
\`\`\`

### 🔄 Sorting Engine

\`\`\`bash
# Sort playlist
GET /sort?by=title&algorithm=merge&reverse=false

# Compare all algorithms
GET /sort?by=duration&compare=true

# Get available sort criteria
GET /sort/criteria

# Get available algorithms
GET /sort/algorithms

# Sort custom songs
POST /sort/custom
{
  "songs": [/* array of songs */],
  "criteria": "title",
  "algorithm": "quick",
  "reverse": false
}

# Get performance metrics
GET /sort/performance?criteria=title&sampleSize=1000
\`\`\`

### 🎮 Mini Player (Queue)

\`\`\`bash
# Get mini player queue
GET /mini-player?limit=5

# Play next song (dequeue)
POST /mini-player/play

# Add song to queue
POST /mini-player/add
{
  "song": {
    "title": "Song Title",
    "artist": "Artist Name"
  }
}

# Add multiple songs
POST /mini-player/add-batch
{
  "songs": [/* array of songs */]
}

# Remove song from queue
DELETE /mini-player/:songId

# Shuffle queue
POST /mini-player/shuffle

# Load from main playlist
POST /mini-player/load-from-playlist
{
  "startIndex": 0,
  "count": 5,
  "shuffle": false
}

# Preload next songs
POST /mini-player/preload
{
  "currentSongId": "song-id",
  "preloadCount": 3
}
\`\`\`

### 📊 System Snapshot

\`\`\`bash
# Get complete system snapshot
GET /snapshot

# Get dashboard data
GET /snapshot/dashboard

# Get top longest songs
GET /snapshot/top-songs?limit=5

# Get recently played
GET /snapshot/recent-plays?limit=10

# Get rating distribution
GET /snapshot/rating-distribution

# Get performance metrics
GET /snapshot/performance

# Get system health
GET /snapshot/health

# Get memory usage
GET /snapshot/memory-usage

# Export snapshot data
GET /snapshot/export?format=json
\`\`\`

## 🧪 Testing

\`\`\`bash
# Run all tests
npm test

# Run specific test suite
npm test -- --grep "Playlist"

# Run with coverage
npm run test:coverage
\`\`\`

## 📈 Performance Characteristics

### Data Structure Operations

| Operation | Playlist (DLL) | History (Stack) | Ratings (BST) | Lookup (HashMap) | Mini Player (Queue) |
|---|---|---|---|---|---|
| **Insert** | O(1) at ends, O(n) middle | O(1) | O(log n) avg | O(1) avg | O(1) |
| **Delete** | O(1) at ends, O(n) middle | O(1) | O(log n) avg | O(1) avg | O(1) |
| **Search** | O(n) | O(n) | O(log n) avg | O(1) avg | O(n) |
| **Access** | O(n) | O(1) top only | O(log n) avg | O(1) avg | O(1) front |

### Memory Usage

- **Playlist**: ~0.5KB per song
- **History**: ~0.3KB per entry  
- **Ratings**: ~0.4KB per rated song
- **Lookup**: ~0.6KB per indexed song
- **Mini Player**: ~0.2KB per queued song

## 🔧 Configuration

### Server Configuration

\`\`\`javascript
// src/config/server.js
export const serverConfig = {
  port: process.env.PORT || 5000,
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000 // requests per window
  }
};
\`\`\`

### Data Structure Limits

\`\`\`javascript
// Default capacity limits
const LIMITS = {
  PLAYLIST_MAX_SIZE: 10000,
  HISTORY_MAX_SIZE: 100,
  MINI_PLAYER_MAX_SIZE: 10,
  LOOKUP_INITIAL_CAPACITY: 64
};
\`\`\`

## 🚀 Deployment

### Production Build

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

### Docker Deployment

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
\`\`\`

### Environment Setup

\`\`\`bash
# Production environment variables
NODE_ENV=production
PORT=5000
CORS_ORIGIN=https://your-frontend-domain.com
\`\`\`

## 🔍 Monitoring & Analytics

### Health Check Endpoint

\`\`\`bash
GET /health
\`\`\`

Response:
\`\`\`json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600,
  "environment": "production"
}
\`\`\`

### Performance Monitoring

The system provides real-time performance metrics:

- Memory usage tracking
- Data structure size monitoring  
- Algorithm performance comparison
- System health status
- Request/response analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Use ESLint configuration provided
- Follow JSDoc commenting standards
- Include time/space complexity comments
- Write comprehensive tests

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern Node.js and Express.js
- Implements classic computer science data structures
- Optimized for real-world music streaming applications
- Designed for educational and production use

---

**PlayWise Backend** - Where music meets computer science! 🎵✨
