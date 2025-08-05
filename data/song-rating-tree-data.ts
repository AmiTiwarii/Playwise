export interface RatedSong {
  id: string
  title: string
  artist: string
  duration: string
  rating: number
  genre?: string
  addedAt: string
}

// Binary Search Tree Node for song ratings
export class BSTNode {
  song: RatedSong
  left: BSTNode | null = null
  right: BSTNode | null = null

  constructor(song: RatedSong) {
    this.song = song
  }
}

// Binary Search Tree for song ratings
export class SongRatingBST {
  root: BSTNode | null = null

  insert(song: RatedSong): void {
    this.root = this.insertNode(this.root, song)
  }

  private insertNode(node: BSTNode | null, song: RatedSong): BSTNode {
    if (!node) {
      return new BSTNode(song)
    }

    if (song.rating < node.song.rating) {
      node.left = this.insertNode(node.left, song)
    } else if (song.rating > node.song.rating) {
      node.right = this.insertNode(node.right, song)
    } else {
      // Same rating, compare by title for consistent ordering
      if (song.title < node.song.title) {
        node.left = this.insertNode(node.left, song)
      } else {
        node.right = this.insertNode(node.right, song)
      }
    }

    return node
  }

  delete(songId: string): void {
    this.root = this.deleteNode(this.root, songId)
  }

  private deleteNode(node: BSTNode | null, songId: string): BSTNode | null {
    if (!node) return null

    if (node.song.id === songId) {
      // Node to delete found
      if (!node.left && !node.right) return null
      if (!node.left) return node.right
      if (!node.right) return node.left

      // Node has two children
      const minRight = this.findMin(node.right)
      node.song = minRight.song
      node.right = this.deleteNode(node.right, minRight.song.id)
    } else {
      node.left = this.deleteNode(node.left, songId)
      node.right = this.deleteNode(node.right, songId)
    }

    return node
  }

  private findMin(node: BSTNode): BSTNode {
    while (node.left) {
      node = node.left
    }
    return node
  }

  searchByRating(rating: number): RatedSong[] {
    const results: RatedSong[] = []
    this.searchByRatingHelper(this.root, rating, results)
    return results
  }

  private searchByRatingHelper(node: BSTNode | null, rating: number, results: RatedSong[]): void {
    if (!node) return

    if (node.song.rating === rating) {
      results.push(node.song)
    }

    if (rating <= node.song.rating) {
      this.searchByRatingHelper(node.left, rating, results)
    }
    if (rating >= node.song.rating) {
      this.searchByRatingHelper(node.right, rating, results)
    }
  }

  getRatingRange(minRating: number, maxRating: number): RatedSong[] {
    const results: RatedSong[] = []
    this.getRatingRangeHelper(this.root, minRating, maxRating, results)
    return results.sort((a, b) => b.rating - a.rating) // Sort by rating descending
  }

  private getRatingRangeHelper(node: BSTNode | null, minRating: number, maxRating: number, results: RatedSong[]): void {
    if (!node) return

    if (node.song.rating >= minRating && node.song.rating <= maxRating) {
      results.push(node.song)
    }

    if (minRating < node.song.rating) {
      this.getRatingRangeHelper(node.left, minRating, maxRating, results)
    }
    if (maxRating > node.song.rating) {
      this.getRatingRangeHelper(node.right, minRating, maxRating, results)
    }
  }

  inOrderTraversal(): RatedSong[] {
    const result: RatedSong[] = []
    this.inOrderHelper(this.root, result)
    return result
  }

  private inOrderHelper(node: BSTNode | null, result: RatedSong[]): void {
    if (node) {
      this.inOrderHelper(node.left, result)
      result.push(node.song)
      this.inOrderHelper(node.right, result)
    }
  }

  getTreeStructure(): any {
    return this.getNodeStructure(this.root)
  }

  private getNodeStructure(node: BSTNode | null): any {
    if (!node) return null

    return {
      song: node.song,
      left: this.getNodeStructure(node.left),
      right: this.getNodeStructure(node.right),
    }
  }
}

// Dummy data
export const dummyRatedSongs: RatedSong[] = [
  {
    id: "r1",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    duration: "5:55",
    rating: 5,
    genre: "Rock",
    addedAt: "2024-01-15",
  },
  {
    id: "r2",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    duration: "8:02",
    rating: 5,
    genre: "Rock",
    addedAt: "2024-01-16",
  },
  {
    id: "r3",
    title: "Hotel California",
    artist: "Eagles",
    duration: "6:30",
    rating: 5,
    genre: "Rock",
    addedAt: "2024-01-17",
  },
  {
    id: "r4",
    title: "Imagine",
    artist: "John Lennon",
    duration: "3:07",
    rating: 5,
    genre: "Pop",
    addedAt: "2024-01-18",
  },
  {
    id: "r5",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    duration: "5:03",
    rating: 5,
    genre: "Rock",
    addedAt: "2024-01-19",
  },
  {
    id: "r6",
    title: "Billie Jean",
    artist: "Michael Jackson",
    duration: "4:54",
    rating: 4,
    genre: "Pop",
    addedAt: "2024-01-20",
  },
  {
    id: "r7",
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    duration: "5:01",
    rating: 4,
    genre: "Grunge",
    addedAt: "2024-01-21",
  },
  {
    id: "r8",
    title: "Like a Rolling Stone",
    artist: "Bob Dylan",
    duration: "6:13",
    rating: 4,
    genre: "Folk Rock",
    addedAt: "2024-01-22",
  },
  {
    id: "r9",
    title: "Hey Jude",
    artist: "The Beatles",
    duration: "7:11",
    rating: 4,
    genre: "Pop Rock",
    addedAt: "2024-01-23",
  },
  {
    id: "r10",
    title: "Purple Haze",
    artist: "Jimi Hendrix",
    duration: "2:50",
    rating: 4,
    genre: "Rock",
    addedAt: "2024-01-24",
  },
  {
    id: "r11",
    title: "Good Vibrations",
    artist: "The Beach Boys",
    duration: "3:39",
    rating: 3,
    genre: "Pop",
    addedAt: "2024-01-25",
  },
  {
    id: "r12",
    title: "Respect",
    artist: "Aretha Franklin",
    duration: "2:28",
    rating: 3,
    genre: "Soul",
    addedAt: "2024-01-26",
  },
  {
    id: "r13",
    title: "What's Going On",
    artist: "Marvin Gaye",
    duration: "3:53",
    rating: 3,
    genre: "Soul",
    addedAt: "2024-01-27",
  },
  {
    id: "r14",
    title: "Waterloo Sunset",
    artist: "The Kinks",
    duration: "3:12",
    rating: 3,
    genre: "Rock",
    addedAt: "2024-01-28",
  },
  {
    id: "r15",
    title: "Dancing Queen",
    artist: "ABBA",
    duration: "3:51",
    rating: 2,
    genre: "Pop",
    addedAt: "2024-01-29",
  },
  {
    id: "r16",
    title: "I Will Survive",
    artist: "Gloria Gaynor",
    duration: "3:18",
    rating: 2,
    genre: "Disco",
    addedAt: "2024-01-30",
  },
  {
    id: "r17",
    title: "Stayin' Alive",
    artist: "Bee Gees",
    duration: "4:45",
    rating: 2,
    genre: "Disco",
    addedAt: "2024-01-31",
  },
  {
    id: "r18",
    title: "YMCA",
    artist: "Village People",
    duration: "3:45",
    rating: 1,
    genre: "Disco",
    addedAt: "2024-02-01",
  },
  {
    id: "r19",
    title: "Macarena",
    artist: "Los Del Rio",
    duration: "4:12",
    rating: 1,
    genre: "Latin Pop",
    addedAt: "2024-02-02",
  },
]

// API functions
export const fetchRatedSongs = async (): Promise<RatedSong[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/songs/rated')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 500))
    return dummyRatedSongs
  } catch (error) {
    console.error("Failed to fetch rated songs:", error)
    return dummyRatedSongs
  }
}

export const updateSongRating = async (songId: string, rating: number): Promise<void> => {
  try {
    // Replace with actual API call
    // await fetch(`/api/songs/${songId}/rating`, {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ rating })
    // })

    await new Promise((resolve) => setTimeout(resolve, 300))

    // Update dummy data
    const songIndex = dummyRatedSongs.findIndex((s) => s.id === songId)
    if (songIndex !== -1) {
      dummyRatedSongs[songIndex].rating = rating
    }
  } catch (error) {
    console.error("Failed to update song rating:", error)
    throw error
  }
}

export const deleteSongFromRatings = async (songId: string): Promise<void> => {
  try {
    // Replace with actual API call
    // await fetch(`/api/songs/${songId}`, { method: 'DELETE' })

    await new Promise((resolve) => setTimeout(resolve, 200))

    // Remove from dummy data
    const songIndex = dummyRatedSongs.findIndex((s) => s.id === songId)
    if (songIndex !== -1) {
      dummyRatedSongs.splice(songIndex, 1)
    }
  } catch (error) {
    console.error("Failed to delete song:", error)
    throw error
  }
}

export const addSongWithRating = async (song: Omit<RatedSong, "id" | "addedAt">): Promise<RatedSong> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/songs', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(song)
    // })
    // return await response.json()

    const newSong: RatedSong = {
      ...song,
      id: Date.now().toString(),
      addedAt: new Date().toISOString(),
    }

    dummyRatedSongs.push(newSong)
    await new Promise((resolve) => setTimeout(resolve, 300))
    return newSong
  } catch (error) {
    console.error("Failed to add song:", error)
    throw error
  }
}
