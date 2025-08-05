export interface Song {
  id: string
  title: string
  artist: string
  duration: string
  rating?: number
  addedAt: string
}

export interface Playlist {
  id: string
  name: string
  description: string
  songs: Song[]
  createdAt: string
  updatedAt: string
}

// Doubly Linked List Node for playlist visualization
export class PlaylistNode {
  song: Song
  next: PlaylistNode | null = null
  prev: PlaylistNode | null = null

  constructor(song: Song) {
    this.song = song
  }
}

export class DoublyLinkedPlaylist {
  head: PlaylistNode | null = null
  tail: PlaylistNode | null = null
  size = 0

  addSong(song: Song): void {
    const newNode = new PlaylistNode(song)

    if (!this.head) {
      this.head = this.tail = newNode
    } else {
      newNode.prev = this.tail
      this.tail!.next = newNode
      this.tail = newNode
    }
    this.size++
  }

  removeSong(songId: string): boolean {
    let current = this.head

    while (current) {
      if (current.song.id === songId) {
        if (current.prev) current.prev.next = current.next
        else this.head = current.next

        if (current.next) current.next.prev = current.prev
        else this.tail = current.prev

        this.size--
        return true
      }
      current = current.next
    }
    return false
  }

  toArray(): Song[] {
    const songs: Song[] = []
    let current = this.head
    while (current) {
      songs.push(current.song)
      current = current.next
    }
    return songs
  }

  reverse(): void {
    let current = this.head
    let temp: PlaylistNode | null = null

    while (current) {
      temp = current.prev
      current.prev = current.next
      current.next = temp
      current = current.prev
    }

    if (temp) {
      this.head = temp.prev
    }
  }
}

// Dummy data
export const dummyPlaylists: Playlist[] = [
  {
    id: "1",
    name: "My Favorites",
    description: "All-time favorite songs",
    songs: [
      { id: "s1", title: "Bohemian Rhapsody", artist: "Queen", duration: "5:55", rating: 5, addedAt: "2024-01-15" },
      {
        id: "s2",
        title: "Stairway to Heaven",
        artist: "Led Zeppelin",
        duration: "8:02",
        rating: 5,
        addedAt: "2024-01-16",
      },
      { id: "s3", title: "Hotel California", artist: "Eagles", duration: "6:30", rating: 5, addedAt: "2024-01-17" },
    ],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-17",
  },
  {
    id: "2",
    name: "Workout Mix",
    description: "High energy songs for workouts",
    songs: [
      { id: "s4", title: "Eye of the Tiger", artist: "Survivor", duration: "4:05", rating: 4, addedAt: "2024-01-18" },
      { id: "s5", title: "Stronger", artist: "Kanye West", duration: "5:12", rating: 4, addedAt: "2024-01-19" },
    ],
    createdAt: "2024-01-18",
    updatedAt: "2024-01-19",
  },
]

export const dummySongs: Song[] = [
  { id: "s6", title: "Imagine", artist: "John Lennon", duration: "3:07", rating: 5, addedAt: "2024-01-20" },
  {
    id: "s7",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    duration: "5:03",
    rating: 5,
    addedAt: "2024-01-21",
  },
  { id: "s8", title: "Billie Jean", artist: "Michael Jackson", duration: "4:54", rating: 5, addedAt: "2024-01-22" },
  { id: "s9", title: "Smells Like Teen Spirit", artist: "Nirvana", duration: "5:01", rating: 4, addedAt: "2024-01-23" },
  { id: "s10", title: "Like a Rolling Stone", artist: "Bob Dylan", duration: "6:13", rating: 5, addedAt: "2024-01-24" },
]

// API functions
export const fetchPlaylists = async (): Promise<Playlist[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playlists')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 500))
    return dummyPlaylists
  } catch (error) {
    console.error("Failed to fetch playlists:", error)
    return dummyPlaylists
  }
}

export const createPlaylist = async (name: string, description: string): Promise<Playlist> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/playlists', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, description })
    // })
    // return await response.json()

    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      description,
      songs: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await new Promise((resolve) => setTimeout(resolve, 300))
    return newPlaylist
  } catch (error) {
    console.error("Failed to create playlist:", error)
    throw error
  }
}

export const addSongToPlaylist = async (playlistId: string, song: Song): Promise<void> => {
  try {
    // Replace with actual API call
    // await fetch(`/api/playlists/${playlistId}/songs`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(song)
    // })

    await new Promise((resolve) => setTimeout(resolve, 200))
  } catch (error) {
    console.error("Failed to add song to playlist:", error)
    throw error
  }
}

export const removeSongFromPlaylist = async (playlistId: string, songId: string): Promise<void> => {
  try {
    // Replace with actual API call
    // await fetch(`/api/playlists/${playlistId}/songs/${songId}`, {
    //   method: 'DELETE'
    // })

    await new Promise((resolve) => setTimeout(resolve, 200))
  } catch (error) {
    console.error("Failed to remove song from playlist:", error)
    throw error
  }
}

export const fetchAvailableSongs = async (): Promise<Song[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/songs')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 300))
    return dummySongs
  } catch (error) {
    console.error("Failed to fetch available songs:", error)
    return dummySongs
  }
}
