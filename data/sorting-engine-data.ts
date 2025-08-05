export interface SortableSong {
  id: string
  title: string
  artist: string
  duration: string
  durationSeconds: number
  rating?: number
  addedAt: string
  addedTimestamp: number
  playCount?: number
  genre?: string
}

// Sorting algorithms implementation
export class SortingEngine {
  // Merge Sort implementation
  static mergeSort<T>(arr: T[], compareFn: (a: T, b: T) => number): T[] {
    if (arr.length <= 1) return arr

    const mid = Math.floor(arr.length / 2)
    const left = this.mergeSort(arr.slice(0, mid), compareFn)
    const right = this.mergeSort(arr.slice(mid), compareFn)

    return this.merge(left, right, compareFn)
  }

  private static merge<T>(left: T[], right: T[], compareFn: (a: T, b: T) => number): T[] {
    const result: T[] = []
    let leftIndex = 0
    let rightIndex = 0

    while (leftIndex < left.length && rightIndex < right.length) {
      if (compareFn(left[leftIndex], right[rightIndex]) <= 0) {
        result.push(left[leftIndex])
        leftIndex++
      } else {
        result.push(right[rightIndex])
        rightIndex++
      }
    }

    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex))
  }

  // Quick Sort implementation
  static quickSort<T>(arr: T[], compareFn: (a: T, b: T) => number): T[] {
    if (arr.length <= 1) return arr

    const pivot = arr[Math.floor(arr.length / 2)]
    const left = arr.filter((item) => compareFn(item, pivot) < 0)
    const middle = arr.filter((item) => compareFn(item, pivot) === 0)
    const right = arr.filter((item) => compareFn(item, pivot) > 0)

    return [...this.quickSort(left, compareFn), ...middle, ...this.quickSort(right, compareFn)]
  }

  // Comparison functions
  static comparers = {
    titleAsc: (a: SortableSong, b: SortableSong) => a.title.localeCompare(b.title),
    titleDesc: (a: SortableSong, b: SortableSong) => b.title.localeCompare(a.title),
    artistAsc: (a: SortableSong, b: SortableSong) => a.artist.localeCompare(b.artist),
    artistDesc: (a: SortableSong, b: SortableSong) => b.artist.localeCompare(a.artist),
    durationAsc: (a: SortableSong, b: SortableSong) => a.durationSeconds - b.durationSeconds,
    durationDesc: (a: SortableSong, b: SortableSong) => b.durationSeconds - a.durationSeconds,
    recentlyAddedAsc: (a: SortableSong, b: SortableSong) => a.addedTimestamp - b.addedTimestamp,
    recentlyAddedDesc: (a: SortableSong, b: SortableSong) => b.addedTimestamp - a.addedTimestamp,
    ratingAsc: (a: SortableSong, b: SortableSong) => (a.rating || 0) - (b.rating || 0),
    ratingDesc: (a: SortableSong, b: SortableSong) => (b.rating || 0) - (a.rating || 0),
    playCountAsc: (a: SortableSong, b: SortableSong) => (a.playCount || 0) - (b.playCount || 0),
    playCountDesc: (a: SortableSong, b: SortableSong) => (b.playCount || 0) - (a.playCount || 0),
  }
}

// Helper function to convert duration string to seconds
const durationToSeconds = (duration: string): number => {
  const parts = duration.split(":").map(Number)
  return parts.length === 2 ? parts[0] * 60 + parts[1] : 0
}

// Dummy data
export const dummySortableSongs: SortableSong[] = [
  {
    id: "sort_001",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    duration: "5:55",
    durationSeconds: durationToSeconds("5:55"),
    rating: 5,
    addedAt: "2024-01-15",
    addedTimestamp: new Date("2024-01-15").getTime(),
    playCount: 1247,
    genre: "Rock",
  },
  {
    id: "sort_002",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    duration: "8:02",
    durationSeconds: durationToSeconds("8:02"),
    rating: 5,
    addedAt: "2024-01-16",
    addedTimestamp: new Date("2024-01-16").getTime(),
    playCount: 892,
    genre: "Rock",
  },
  {
    id: "sort_003",
    title: "Hotel California",
    artist: "Eagles",
    duration: "6:30",
    durationSeconds: durationToSeconds("6:30"),
    rating: 5,
    addedAt: "2024-01-17",
    addedTimestamp: new Date("2024-01-17").getTime(),
    playCount: 756,
    genre: "Rock",
  },
  {
    id: "sort_004",
    title: "Imagine",
    artist: "John Lennon",
    duration: "3:07",
    durationSeconds: durationToSeconds("3:07"),
    rating: 5,
    addedAt: "2024-01-18",
    addedTimestamp: new Date("2024-01-18").getTime(),
    playCount: 634,
    genre: "Pop",
  },
  {
    id: "sort_005",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    duration: "5:03",
    durationSeconds: durationToSeconds("5:03"),
    rating: 5,
    addedAt: "2024-01-19",
    addedTimestamp: new Date("2024-01-19").getTime(),
    playCount: 523,
    genre: "Rock",
  },
  {
    id: "sort_006",
    title: "Billie Jean",
    artist: "Michael Jackson",
    duration: "4:54",
    durationSeconds: durationToSeconds("4:54"),
    rating: 4,
    addedAt: "2024-01-20",
    addedTimestamp: new Date("2024-01-20").getTime(),
    playCount: 445,
    genre: "Pop",
  },
  {
    id: "sort_007",
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    duration: "5:01",
    durationSeconds: durationToSeconds("5:01"),
    rating: 4,
    addedAt: "2024-01-21",
    addedTimestamp: new Date("2024-01-21").getTime(),
    playCount: 387,
    genre: "Grunge",
  },
  {
    id: "sort_008",
    title: "Like a Rolling Stone",
    artist: "Bob Dylan",
    duration: "6:13",
    durationSeconds: durationToSeconds("6:13"),
    rating: 4,
    addedAt: "2024-01-22",
    addedTimestamp: new Date("2024-01-22").getTime(),
    playCount: 298,
    genre: "Folk Rock",
  },
  {
    id: "sort_009",
    title: "Hey Jude",
    artist: "The Beatles",
    duration: "7:11",
    durationSeconds: durationToSeconds("7:11"),
    rating: 4,
    addedAt: "2024-01-23",
    addedTimestamp: new Date("2024-01-23").getTime(),
    playCount: 567,
    genre: "Pop Rock",
  },
  {
    id: "sort_010",
    title: "Purple Haze",
    artist: "Jimi Hendrix",
    duration: "2:50",
    durationSeconds: durationToSeconds("2:50"),
    rating: 4,
    addedAt: "2024-01-24",
    addedTimestamp: new Date("2024-01-24").getTime(),
    playCount: 412,
    genre: "Rock",
  },
  {
    id: "sort_011",
    title: "Blinding Lights",
    artist: "The Weeknd",
    duration: "3:20",
    durationSeconds: durationToSeconds("3:20"),
    rating: 4,
    addedAt: "2024-01-25",
    addedTimestamp: new Date("2024-01-25").getTime(),
    playCount: 892,
    genre: "Synthpop",
  },
  {
    id: "sort_012",
    title: "Shape of You",
    artist: "Ed Sheeran",
    duration: "3:53",
    durationSeconds: durationToSeconds("3:53"),
    rating: 4,
    addedAt: "2024-01-26",
    addedTimestamp: new Date("2024-01-26").getTime(),
    playCount: 756,
    genre: "Pop",
  },
  {
    id: "sort_013",
    title: "Bad Guy",
    artist: "Billie Eilish",
    duration: "3:14",
    durationSeconds: durationToSeconds("3:14"),
    rating: 5,
    addedAt: "2024-01-27",
    addedTimestamp: new Date("2024-01-27").getTime(),
    playCount: 634,
    genre: "Pop",
  },
  {
    id: "sort_014",
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    duration: "2:54",
    durationSeconds: durationToSeconds("2:54"),
    rating: 4,
    addedAt: "2024-01-28",
    addedTimestamp: new Date("2024-01-28").getTime(),
    playCount: 523,
    genre: "Pop",
  },
  {
    id: "sort_015",
    title: "Levitating",
    artist: "Dua Lipa",
    duration: "3:23",
    durationSeconds: durationToSeconds("3:23"),
    rating: 5,
    addedAt: "2024-01-29",
    addedTimestamp: new Date("2024-01-29").getTime(),
    playCount: 445,
    genre: "Pop",
  },
]

// API functions
export const fetchSortableSongs = async (): Promise<SortableSong[]> => {
  try {
    // Replace with actual API call
    // const response = await fetch('/api/songs/sortable')
    // return await response.json()

    await new Promise((resolve) => setTimeout(resolve, 500))
    return dummySortableSongs
  } catch (error) {
    console.error("Failed to fetch sortable songs:", error)
    return dummySortableSongs
  }
}

export const sortSongs = async (
  songs: SortableSong[],
  sortBy: string,
  algorithm: "merge" | "quick",
): Promise<{ sortedSongs: SortableSong[]; sortTime: number }> => {
  try {
    // Replace with actual API call for server-side sorting
    // const response = await fetch('/api/songs/sort', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ songs, sortBy, algorithm })
    // })
    // return await response.json()

    const startTime = performance.now()

    const comparer = SortingEngine.comparers[sortBy as keyof typeof SortingEngine.comparers]
    if (!comparer) throw new Error("Invalid sort criteria")

    let sortedSongs: SortableSong[]
    if (algorithm === "merge") {
      sortedSongs = SortingEngine.mergeSort([...songs], comparer)
    } else {
      sortedSongs = SortingEngine.quickSort([...songs], comparer)
    }

    const endTime = performance.now()
    const sortTime = endTime - startTime

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    return { sortedSongs, sortTime }
  } catch (error) {
    console.error("Failed to sort songs:", error)
    throw error
  }
}
