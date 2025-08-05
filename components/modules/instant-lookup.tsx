"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Music, Clock, User, Calendar, Play, Star, Hash, Disc, FileAudio, Activity, Zap } from "lucide-react"
import { fetchSongMetadata, SongHashMap, type SongMetadata } from "@/data/instant-lookup-data"

export function InstantLookup() {
  const [songs, setSongs] = useState<SongMetadata[]>([])
  const [searchResults, setSearchResults] = useState<SongMetadata[]>([])
  const [selectedSong, setSelectedSong] = useState<SongMetadata | null>(null)
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchById, setSearchById] = useState("")
  const [searchByTitle, setSearchByTitle] = useState("")
  const [searchTime, setSearchTime] = useState<number>(0)

  // Initialize hash map
  const hashMap = useMemo(() => new SongHashMap(), [])

  useEffect(() => {
    loadSongs()
  }, [])

  const loadSongs = async () => {
    setLoading(true)
    try {
      const songsData = await fetchSongMetadata()
      setSongs(songsData)

      // Populate hash map for O(1) lookups
      songsData.forEach((song) => hashMap.insert(song))

      setSearchResults(songsData)
    } catch (error) {
      console.error("Failed to load songs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleInstantSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        setSearchResults(songs)
        setSearchTime(0)
        return
      }

      setSearching(true)
      const startTime = performance.now()

      try {
        // Use hash map for instant O(1) lookup
        const results = hashMap.fuzzySearch(query)
        const endTime = performance.now()

        setSearchResults(results)
        setSearchTime(endTime - startTime)
      } catch (error) {
        console.error("Search failed:", error)
        setSearchResults([])
      } finally {
        setSearching(false)
      }
    },
    [songs, hashMap],
  )

  const handleSearchById = async () => {
    if (!searchById.trim()) return

    setSearching(true)
    const startTime = performance.now()

    try {
      // O(1) lookup by ID
      const result = hashMap.searchById(searchById)
      const endTime = performance.now()

      if (result) {
        setSelectedSong(result)
        setSearchResults([result])
      } else {
        setSearchResults([])
      }
      setSearchTime(endTime - startTime)
    } catch (error) {
      console.error("ID search failed:", error)
    } finally {
      setSearching(false)
    }
  }

  const handleSearchByTitle = async () => {
    if (!searchByTitle.trim()) return

    setSearching(true)
    const startTime = performance.now()

    try {
      const results = hashMap.searchByTitle(searchByTitle)
      const endTime = performance.now()

      setSearchResults(results)
      setSearchTime(endTime - startTime)
    } catch (error) {
      console.error("Title search failed:", error)
    } finally {
      setSearching(false)
    }
  }

  const formatFileSize = (size: string) => size
  const formatLastPlayed = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + " " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-full mb-4" />
              <div className="space-y-3">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <Zap className="w-8 h-8" />
          <span>Instant Song Lookup</span>
        </h1>
        <p className="text-muted-foreground">
          O(1) search experience with hash map implementation - {songs.length} songs indexed
        </p>
      </div>

      {/* Search Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-500">{searchTime.toFixed(2)}ms</div>
            <div className="text-xs text-muted-foreground">Search Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-500">O(1)</div>
            <div className="text-xs text-muted-foreground">Time Complexity</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-500">{hashMap.size()}</div>
            <div className="text-xs text-muted-foreground">Indexed Songs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-500">{searchResults.length}</div>
            <div className="text-xs text-muted-foreground">Results Found</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search Interface */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Search Interface</span>
            </CardTitle>
            <CardDescription>Multiple search methods with instant results</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="instant" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="instant">Instant Search</TabsTrigger>
                <TabsTrigger value="id">Search by ID</TabsTrigger>
                <TabsTrigger value="title">Search by Title</TabsTrigger>
              </TabsList>

              <TabsContent value="instant" className="space-y-4">
                <div>
                  <Label htmlFor="instant-search">Instant Fuzzy Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="instant-search"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value)
                        handleInstantSearch(e.target.value)
                      }}
                      placeholder="Search by title, artist, album, or genre..."
                      className="pl-10"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Real-time search across all metadata fields</p>
                </div>
              </TabsContent>

              <TabsContent value="id" className="space-y-4">
                <div>
                  <Label htmlFor="id-search">Search by Song ID</Label>
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="id-search"
                        value={searchById}
                        onChange={(e) => setSearchById(e.target.value)}
                        placeholder="e.g., song_001"
                        className="pl-10"
                      />
                    </div>
                    <Button onClick={handleSearchById} disabled={searching}>
                      {searching ? "Searching..." : "Search"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">O(1) direct lookup by unique song identifier</p>
                </div>
              </TabsContent>

              <TabsContent value="title" className="space-y-4">
                <div>
                  <Label htmlFor="title-search">Search by Exact Title</Label>
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <Music className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="title-search"
                        value={searchByTitle}
                        onChange={(e) => setSearchByTitle(e.target.value)}
                        placeholder="Enter exact song title"
                        className="pl-10"
                      />
                    </div>
                    <Button onClick={handleSearchByTitle} disabled={searching}>
                      {searching ? "Searching..." : "Search"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Indexed search for exact title matches</p>
                </div>
              </TabsContent>
            </Tabs>

            {/* Search Results */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Search Results ({searchResults.length})</h3>
                {searchTime > 0 && (
                  <Badge variant="outline" className="flex items-center space-x-1">
                    <Activity className="w-3 h-3" />
                    <span>{searchTime.toFixed(2)}ms</span>
                  </Badge>
                )}
              </div>

              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {searchResults.map((song) => (
                    <div
                      key={song.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted/50 ${
                        selectedSong?.id === song.id ? "bg-primary/10 border-primary" : ""
                      }`}
                      onClick={() => setSelectedSong(song)}
                    >
                      <div className="flex items-center space-x-3">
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
                              <Hash className="w-3 h-3" />
                              <span className="font-mono text-xs">{song.id}</span>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>

        {/* Song Metadata Display */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileAudio className="w-5 h-5" />
              <span>Song Metadata</span>
            </CardTitle>
            <CardDescription>Detailed information display</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedSong ? (
              <div className="space-y-4">
                {/* Song Header */}
                <div className="text-center pb-4 border-b">
                  <div className="w-20 h-20 mx-auto rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-3">
                    <Music className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg">{selectedSong.title}</h3>
                  <p className="text-muted-foreground">{selectedSong.artist}</p>
                  {selectedSong.rating && (
                    <div className="flex items-center justify-center space-x-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < selectedSong.rating! ? "fill-current text-yellow-500" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Metadata Fields */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Hash className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Song ID</p>
                      <p className="text-xs text-muted-foreground font-mono">{selectedSong.id}</p>
                    </div>
                  </div>

                  {selectedSong.album && (
                    <div className="flex items-center space-x-2">
                      <Disc className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Album</p>
                        <p className="text-xs text-muted-foreground">{selectedSong.album}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Duration</p>
                      <p className="text-xs text-muted-foreground">{selectedSong.duration}</p>
                    </div>
                  </div>

                  {selectedSong.genre && (
                    <div className="flex items-center space-x-2">
                      <Music className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Genre</p>
                        <Badge variant="outline" className="text-xs">
                          {selectedSong.genre}
                        </Badge>
                      </div>
                    </div>
                  )}

                  {selectedSong.year && (
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Year</p>
                        <p className="text-xs text-muted-foreground">{selectedSong.year}</p>
                      </div>
                    </div>
                  )}

                  {selectedSong.playCount && (
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Play Count</p>
                        <p className="text-xs text-muted-foreground">{selectedSong.playCount.toLocaleString()}</p>
                      </div>
                    </div>
                  )}

                  {selectedSong.lastPlayed && (
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Last Played</p>
                        <p className="text-xs text-muted-foreground">{formatLastPlayed(selectedSong.lastPlayed)}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Technical Info */}
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Technical Information</h4>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {selectedSong.fileSize && (
                      <div>
                        <p className="text-muted-foreground">File Size</p>
                        <p className="font-medium">{selectedSong.fileSize}</p>
                      </div>
                    )}
                    {selectedSong.bitrate && (
                      <div>
                        <p className="text-muted-foreground">Bitrate</p>
                        <p className="font-medium">{selectedSong.bitrate}</p>
                      </div>
                    )}
                    {selectedSong.format && (
                      <div>
                        <p className="text-muted-foreground">Format</p>
                        <p className="font-medium">{selectedSong.format}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t">
                  <Button className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    Play Song
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No song selected</p>
                <p>Search and click on a song to view its metadata</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Hash Map Implementation Info */}
      <Card>
        <CardHeader>
          <CardTitle>Hash Map Implementation Details</CardTitle>
          <CardDescription>Understanding the O(1) search performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-6 h-6 text-yellow-500" />
                <span className="font-medium">Instant Lookup</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Direct access to songs by ID using hash table with O(1) time complexity
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Search className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Indexed Search</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Pre-built indexes for titles and artists enable fast fuzzy searching
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-6 h-6 text-green-500" />
                <span className="font-medium">Performance</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Sub-millisecond search times with real-time result updates
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Hash className="w-5 h-5 text-purple-500" />
              <span className="font-medium">Implementation Features</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Hash table for O(1) ID-based lookups</li>
              <li>• Separate indexes for title and artist searches</li>
              <li>• Case-insensitive fuzzy search capabilities</li>
              <li>• Real-time performance monitoring</li>
              <li>• Memory-efficient data structure design</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
