"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { ArrowUpDown, Music, Clock, User, Calendar, Star, Play, Activity, Zap, TrendingUp, Timer } from "lucide-react"
import { fetchSortableSongs, sortSongs, type SortableSong } from "@/data/sorting-engine-data"

export function SortingEngine() {
  const [songs, setSongs] = useState<SortableSong[]>([])
  const [sortedSongs, setSortedSongs] = useState<SortableSong[]>([])
  const [loading, setLoading] = useState(true)
  const [sorting, setSorting] = useState(false)
  const [sortBy, setSortBy] = useState("titleAsc")
  const [algorithm, setAlgorithm] = useState<"merge" | "quick">("merge")
  const [sortTime, setSortTime] = useState<number>(0)
  const [sortProgress, setSortProgress] = useState(0)

  useEffect(() => {
    loadSongs()
  }, [])

  const loadSongs = async () => {
    setLoading(true)
    try {
      const songsData = await fetchSortableSongs()
      setSongs(songsData)
      setSortedSongs(songsData)
    } catch (error) {
      console.error("Failed to load songs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSort = async () => {
    setSorting(true)
    setSortProgress(0)

    // Simulate progress for better UX
    const progressInterval = setInterval(() => {
      setSortProgress((prev) => Math.min(prev + 10, 90))
    }, 50)

    try {
      const { sortedSongs: newSortedSongs, sortTime: newSortTime } = await sortSongs(songs, sortBy, algorithm)
      setSortedSongs(newSortedSongs)
      setSortTime(newSortTime)
      setSortProgress(100)
    } catch (error) {
      console.error("Failed to sort songs:", error)
    } finally {
      clearInterval(progressInterval)
      setTimeout(() => {
        setSorting(false)
        setSortProgress(0)
      }, 500)
    }
  }

  const getSortLabel = (sortKey: string) => {
    const labels: Record<string, string> = {
      titleAsc: "Title (A-Z)",
      titleDesc: "Title (Z-A)",
      artistAsc: "Artist (A-Z)",
      artistDesc: "Artist (Z-A)",
      durationAsc: "Duration (Shortest)",
      durationDesc: "Duration (Longest)",
      recentlyAddedAsc: "Recently Added (Oldest)",
      recentlyAddedDesc: "Recently Added (Newest)",
      ratingAsc: "Rating (Lowest)",
      ratingDesc: "Rating (Highest)",
      playCountAsc: "Play Count (Least)",
      playCountDesc: "Play Count (Most)",
    }
    return labels[sortKey] || sortKey
  }

  const getAlgorithmInfo = (algo: "merge" | "quick") => {
    const info = {
      merge: {
        name: "Merge Sort",
        complexity: "O(n log n)",
        stability: "Stable",
        description: "Divide and conquer algorithm with guaranteed O(n log n) performance",
      },
      quick: {
        name: "Quick Sort",
        complexity: "O(n log n) avg",
        stability: "Unstable",
        description: "In-place sorting with good average performance",
      },
    }
    return info[algo]
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-4 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const algorithmInfo = getAlgorithmInfo(algorithm)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <ArrowUpDown className="w-8 h-8" />
          <span>Sorting Engine</span>
        </h1>
        <p className="text-muted-foreground">
          Advanced sorting algorithms with performance analysis - {songs.length} songs available
        </p>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-500">{sortTime.toFixed(2)}ms</div>
            <div className="text-xs text-muted-foreground">Sort Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-500">{algorithmInfo.complexity}</div>
            <div className="text-xs text-muted-foreground">Time Complexity</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-500">{songs.length}</div>
            <div className="text-xs text-muted-foreground">Total Songs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-500">{algorithmInfo.stability}</div>
            <div className="text-xs text-muted-foreground">Stability</div>
          </CardContent>
        </Card>
      </div>

      {/* Sorting Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Sorting Controls</span>
          </CardTitle>
          <CardDescription>Configure sorting parameters and algorithm selection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="titleAsc">Title (A-Z)</SelectItem>
                  <SelectItem value="titleDesc">Title (Z-A)</SelectItem>
                  <SelectItem value="artistAsc">Artist (A-Z)</SelectItem>
                  <SelectItem value="artistDesc">Artist (Z-A)</SelectItem>
                  <SelectItem value="durationAsc">Duration (Shortest)</SelectItem>
                  <SelectItem value="durationDesc">Duration (Longest)</SelectItem>
                  <SelectItem value="recentlyAddedAsc">Recently Added (Oldest)</SelectItem>
                  <SelectItem value="recentlyAddedDesc">Recently Added (Newest)</SelectItem>
                  <SelectItem value="ratingAsc">Rating (Lowest)</SelectItem>
                  <SelectItem value="ratingDesc">Rating (Highest)</SelectItem>
                  <SelectItem value="playCountAsc">Play Count (Least)</SelectItem>
                  <SelectItem value="playCountDesc">Play Count (Most)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Algorithm</label>
              <Select value={algorithm} onValueChange={(value: "merge" | "quick") => setAlgorithm(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="merge">Merge Sort</SelectItem>
                  <SelectItem value="quick">Quick Sort</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button onClick={handleSort} disabled={sorting} className="w-full">
                {sorting ? (
                  <>
                    <Timer className="w-4 h-4 mr-2 animate-spin" />
                    Sorting...
                  </>
                ) : (
                  <>
                    <ArrowUpDown className="w-4 h-4 mr-2" />
                    Sort Songs
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          {sorting && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Sorting Progress</span>
                <span className="text-sm text-muted-foreground">{sortProgress}%</span>
              </div>
              <Progress value={sortProgress} className="h-2" />
            </div>
          )}

          {/* Algorithm Info */}
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="w-5 h-5 text-blue-500" />
              <span className="font-medium">{algorithmInfo.name}</span>
              <Badge variant="outline">{algorithmInfo.complexity}</Badge>
              <Badge variant={algorithmInfo.stability === "Stable" ? "default" : "secondary"}>
                {algorithmInfo.stability}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{algorithmInfo.description}</p>
          </div>
        </CardContent>
      </Card>

      {/* Sorted Results */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Sorted Results</span>
              </CardTitle>
              <CardDescription>
                Sorted by: {getSortLabel(sortBy)} using {algorithmInfo.name}
              </CardDescription>
            </div>
            {sortTime > 0 && (
              <Badge variant="outline" className="flex items-center space-x-1">
                <Timer className="w-3 h-3" />
                <span>{sortTime.toFixed(2)}ms</span>
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px]">
            <div className="space-y-2">
              {sortedSongs.map((song, index) => (
                <div
                  key={song.id}
                  className="flex items-center space-x-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                >
                  {/* Position Indicator */}
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-medium text-sm">
                    {index + 1}
                  </div>

                  {/* Song Info */}
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Music className="w-5 h-5 text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="font-medium truncate">{song.title}</p>
                      {song.rating && (
                        <Badge variant="secondary" className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-current" />
                          <span>{song.rating}</span>
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span className="truncate">{song.artist}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{song.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{song.addedAt}</span>
                      </div>
                      {song.playCount && (
                        <div className="flex items-center space-x-1">
                          <Activity className="w-3 h-3" />
                          <span>{song.playCount.toLocaleString()} plays</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" variant="ghost">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Algorithm Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Sorting Algorithm Comparison</CardTitle>
          <CardDescription>Understanding different sorting algorithms and their characteristics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Merge Sort */}
            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">M</span>
                </div>
                <div>
                  <h3 className="font-semibold">Merge Sort</h3>
                  <p className="text-sm text-muted-foreground">Divide and Conquer</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Time Complexity:</span>
                  <Badge variant="outline">O(n log n)</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Space Complexity:</span>
                  <Badge variant="outline">O(n)</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Stability:</span>
                  <Badge variant="default">Stable</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Best Case:</span>
                  <Badge variant="outline">O(n log n)</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Worst Case:</span>
                  <Badge variant="outline">O(n log n)</Badge>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Guaranteed O(n log n) performance with stable sorting. Uses additional memory but provides consistent
                results.
              </p>
            </div>

            {/* Quick Sort */}
            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">Q</span>
                </div>
                <div>
                  <h3 className="font-semibold">Quick Sort</h3>
                  <p className="text-sm text-muted-foreground">Divide and Conquer</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Time Complexity:</span>
                  <Badge variant="outline">O(n log n) avg</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Space Complexity:</span>
                  <Badge variant="outline">O(log n)</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Stability:</span>
                  <Badge variant="secondary">Unstable</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Best Case:</span>
                  <Badge variant="outline">O(n log n)</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Worst Case:</span>
                  <Badge variant="destructive">O(n²)</Badge>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                In-place sorting with good average performance. Memory efficient but can degrade to O(n²) in worst case.
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <ArrowUpDown className="w-5 h-5 text-purple-500" />
              <span className="font-medium">Sorting Features</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Multiple sorting criteria: title, artist, duration, rating, play count</li>
              <li>• Ascending and descending order support</li>
              <li>• Real-time performance measurement</li>
              <li>• Algorithm comparison and analysis</li>
              <li>• Stable vs unstable sorting demonstration</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
