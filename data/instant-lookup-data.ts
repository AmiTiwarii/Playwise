export interface SongMetadata {
  id: string
  title: string
  artist: string
  album?: string
  duration: string
  rating?: number
  genre?: string
  year?: number
  playCount?: number
  lastPlayed?: string
  fileSize?: string
  bitrate?: string
  format?: string
}

// Hash Map implementation for O(1) lookup
export class SongHashMap {
  private map: Map<string, SongMetadata> = new Map()
  private titleIndex: Map<string, string[]> = new Map()
  private artistIndex: Map<string, string[]> = new Map()

  insert(song: SongMetadata): void {
    this.map.set(song.id, song)

    // Index by title (lowercase for case-insensitive search)
    const titleKey = song.title.toLowerCase()
    if (!this.titleIndex.has(titleKey)) {
      this.titleIndex.set(titleKey, [])
    }
    this.titleIndex.get(titleKey)!.push(song.id)

    // Index by artist
    const artistKey = song.artist.toLowerCase()
    if (!this.artistIndex.has(artistKey)) {
      this.artistIndex.set(artistKey, [])
    }
    this.artistIndex.get(artistKey)!.push(song.id)
  }

  searchById(id: string): SongMetadata | null {
    return this.map.get(id) || null
  }

  searchByTitle(title: string): SongMetadata[] {
    const titleKey = title.toLowerCase()
    const songIds = this.titleIndex.get(titleKey) || []
    return songIds.map((id) => this.map.get(id)!).filter(Boolean)
  }

  searchByArtist(artist: string): SongMetadata[] {
    const artistKey = artist.toLowerCase()
    const songIds = this.artistIndex.get(artistKey) || []
    return songIds.map((id) => this.map.get(id)!).filter(Boolean)
  }

  fuzzySearch(query: string): SongMetadata[] {
    const queryLower = query.toLowerCase()
    const results: SongMetadata[] = []
    const seen = new Set<string>()

    // Search in titles
    for (const [title, songIds] of this.titleIndex.entries()) {
      if (title.includes(queryLower)) {
        songIds.forEach((id) => {
          if (!seen.has(id)) {
            seen.add(id)
            const song = this.map.get(id)
            if (song) results.push(song)
          }
        })
      }
    }

    // Search in artists
    for (const [artist, songIds] of this.artistIndex.entries()) {
      if (artist.includes(queryLower)) {
        songIds.forEach((id) => {
          if (!seen.has(id)) {
            seen.add(id)
            const song = this.map.get(id)
            if (song) results.push(song)
          }
        })
      }
    }

    return results
  }

  getAllSongs(): SongMetadata[] {
    return Array.from(this.map.values())
  }

  size(): number {
    return this.map.size
  }
}

// Dummy data
export const dummySongMetadata: SongMetadata[] = [
  {
    id: "song_001",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    duration: "5:55",
    rating: 5,
    genre: "Rock",
    year: 1975,
    playCount: 1247,
    lastPlayed: "2024-01-15T10:30:00Z",
    fileSize: "8.5 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_002",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    duration: "8:02",
    rating: 5,
    genre: "Rock",
    year: 1971,
    playCount: 892,
    lastPlayed: "2024-01-14T15:45:00Z",
    fileSize: "11.2 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_003",
    title: "Hotel California",
    artist: "Eagles",
    album: "Hotel California",
    duration: "6:30",
    rating: 5,
    genre: "Rock",
    year: 1976,
    playCount: 756,
    lastPlayed: "2024-01-13T20:15:00Z",
    fileSize: "9.1 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_004",
    title: "Imagine",
    artist: "John Lennon",
    album: "Imagine",
    duration: "3:07",
    rating: 5,
    genre: "Pop",
    year: 1971,
    playCount: 634,
    lastPlayed: "2024-01-12T12:00:00Z",
    fileSize: "4.3 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_005",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    album: "Appetite for Destruction",
    duration: "5:03",
    rating: 5,
    genre: "Rock",
    year: 1987,
    playCount: 523,
    lastPlayed: "2024-01-11T18:30:00Z",
    fileSize: "7.1 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_006",
    title: "Billie Jean",
    artist: "Michael Jackson",
    album: "Thriller",
    duration: "4:54",
    rating: 4,
    genre: "Pop",
    year: 1982,
    playCount: 445,
    lastPlayed: "2024-01-10T14:20:00Z",
    fileSize: "6.8 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_007",
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    duration: "5:01",
    rating: 4,
    genre: "Grunge",
    year: 1991,
    playCount: 387,
    lastPlayed: "2024-01-09T16:45:00Z",
    fileSize: "7.0 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_008",
    title: "Like a Rolling Stone",
    artist: "Bob Dylan",
    album: "Highway 61 Revisited",
    duration: "6:13",
    rating: 4,
    genre: "Folk Rock",
    year: 1965,
    playCount: 298,
    lastPlayed: "2024-01-08T11:15:00Z",
    fileSize: "8.7 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_009",
    title: "Hey Jude",
    artist: "The Beatles",
    album: "Hey Jude",
    duration: "7:11",
    rating: 4,
    genre: "Pop Rock",
    year: 1968,
    playCount: 567,
    lastPlayed: "2024-01-07T19:30:00Z",
    fileSize: "10.1 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_010",
    title: "Purple Haze",
    artist: "Jimi Hendrix",
    album: "Are You Experienced",
    duration: "2:50",
    rating: 4,
    genre: "Rock",
    year: 1967,
    playCount: 412,
    lastPlayed: "2024-01-06T13:45:00Z",
    fileSize: "4.0 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_011",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    rating: 4,
    genre: "Synthpop",
    year: 2019,
    playCount: 892,
    lastPlayed: "2024-01-15T08:15:00Z",
    fileSize: "4.7 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
  {
    id: "song_012",
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    duration: "3:53",
    rating: 4,
    genre: "Pop",
    year: 2017,
    playCount: 756,
    lastPlayed: "2024-01-14T22:30:00Z",
    fileSize: "5.4 MB",
    bitrate: "320 kbps",
    format: "MP3",
  },
]

// API functions
export const fetchSongMetadata = async (): Promise<SongMetadata[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/songs/metadata')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 300))
    return dummySongMetadata
  } catch (error) {
    console.error("Failed to fetch song metadata:", error)
    return dummySongMetadata
  }
}

export const searchSongById = async (id: string): Promise<SongMetadata | null> => {
  try {
    // Replace with actual API call
    // const response = await fetch(`/api/songs/${id}`)
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 100))
    return dummySongMetadata.find((song) => song.id === id) || null
  } catch (error) {
    console.error("Failed to search song by ID:", error)
    return null
  }
}

export const searchSongByTitle = async (title: string): Promise<SongMetadata[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch(`/api/songs/search?title=${encodeURIComponent(title)}`)
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 150))
    return dummySongMetadata.filter((song) => song.title.toLowerCase().includes(title.toLowerCase()))
  } catch (error) {
    console.error("Failed to search songs by title:", error)
    return []
  }
}

export const performFuzzySearch = async (query: string): Promise<SongMetadata[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch(`/api/songs/search?q=${encodeURIComponent(query)}`)
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 200))
    const queryLower = query.toLowerCase()
    return dummySongMetadata.filter(
      (song) =>
        song.title.toLowerCase().includes(queryLower) ||
        song.artist.toLowerCase().includes(queryLower) ||
        song.album?.toLowerCase().includes(queryLower) ||
        song.genre?.toLowerCase().includes(queryLower),
    )
  } catch (error) {
    console.error("Failed to perform fuzzy search:", error)
    return []
  }
}
