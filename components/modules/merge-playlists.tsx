"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { Shuffle, Music, Clock, User, Star, Play, Save, ArrowRight, Timer, Merge } from "lucide-react"
import {
  fetchMergeablePlaylists,
  mergePlaylists,
  savePlaylist,
  type MergeablePlaylist,
  type MergeableSong,
} from "@/data/merge-playlists-data"

export function MergePlaylists() {
  const [playlists, setPlaylists] = useState<MergeablePlaylist[]>([])
  const [selectedPlaylist1, setSelectedPlaylist1] = useState<MergeablePlaylist | null>(null)
  const [selectedPlaylist2, setSelectedPlaylist2] = useState<MergeablePlaylist | null>(null)
  const [mergedPlaylist, setMergedPlaylist] = useState<MergeableSong[]>([])
  const [loading, setLoading] = useState(true)
  const [merging, setMerging] = useState(false)
  const [mergeType, setMergeType] = useState<"alternate" | "rating" | "duration" | "shuffle">("alternate")
  const [mergeTime, setMergeTime] = useState<number>(0)
  const [mergeProgress, setMergeProgress] = useState(0)
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState("")

  useEffect(() => {
    loadPlaylists()
  }, [])

  const loadPlaylists = async () => {
    setLoading(true)
    try {
      const playlistsData = await fetchMergeablePlaylists()
      setPlaylists(playlistsData)
      if (playlistsData.length >= 2) {
        setSelectedPlaylist1(playlistsData[0])
        setSelectedPlaylist2(playlistsData[1])
      }
    } catch (error) {
      console.error("Failed to load playlists:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleMerge = async () => {
    if (!selectedPlaylist1 || !selectedPlaylist2) return

    setMerging(true)
    setMergeProgress(0)

    // Simulate progress for better UX
    const progressInterval = setInterval(() => {
      setMergeProgress((prev) => Math.min(prev + 15, 90))
    }, 100)

    try {
      const { mergedPlaylist: newMergedPlaylist, mergeTime: newMergeTime } = await mergePlaylists(
        selectedPlaylist1.songs,
        selectedPlaylist2.songs,
        mergeType,
      )
      setMergedPlaylist(newMergedPlaylist)
      setMergeTime(newMergeTime)
      setMergeProgress(100)
    } catch (error) {
      console.error("Failed to merge playlists:", error)
    } finally {
      clearInterval(progressInterval)
      setTimeout(() => {
        setMerging(false)
        setMergeProgress(0)
      }, 500)
    }
  }

  const handleSavePlaylist = async () => {
    if (!newPlaylistName.trim() || mergedPlaylist.length === 0) return

    try {
      const savedPlaylist = await savePlaylist(newPlaylistName, mergedPlaylist)
      setPlaylists((prev) => [...prev, savedPlaylist])
      setNewPlaylistName("")
      setIsSaveDialogOpen(false)
    } catch (error) {
      console.error("Failed to save playlist:", error)
    }
  }

  const getMergeTypeInfo = (type: string) => {
    const info = {
      alternate: {
        name: "Alternate Merge",
        description: "Takes one song from each playlist alternately",
        icon: ArrowRight,
      },
      rating: {
        name: "Rating Merge",
        description: "Sorts by rating (highest first)",
        icon: Star,
      },
      duration: {
        name: "Duration Merge",
        description: "Sorts by song duration (shortest first)",
        icon: Clock,
      },
      shuffle: {
        name: "Shuffle Merge",
        description: "Randomly mixes songs from both playlists",
        icon: Shuffle,
      },
    }
    return info[type as keyof typeof info]
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[...Array(5)].map((_, j) => (
                    <Skeleton key={j} className="h-12 w-full" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  const mergeTypeInfo = getMergeTypeInfo(mergeType)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <Merge className="w-8 h-8" />
          <span>Merge Playlists Alternately</span>
        </h1>
        <p className="text-muted-foreground">Combine two playlists using different merging algorithms</p>
      </div>

      {/* Merge Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <mergeTypeInfo.icon className="w-5 h-5" />
            <span>Merge Configuration</span>
          </CardTitle>
          <CardDescription>Select playlists and merge algorithm</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Playlist 1</Label>
              <Select
                value={selectedPlaylist1?.id || ""}
                onValueChange={(value) => setSelectedPlaylist1(playlists.find((p) => p.id === value) || null)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select first playlist" />
                </SelectTrigger>
                <SelectContent>
                  {playlists.map((playlist) => (
                    <SelectItem key={playlist.id} value={playlist.id}>
                      {playlist.name} ({playlist.songs.length} songs)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Playlist 2</Label>
              <Select
                value={selectedPlaylist2?.id || ""}
                onValueChange={(value) => setSelectedPlaylist2(playlists.find((p) => p.id === value) || null)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select second playlist" />
                </SelectTrigger>
                <SelectContent>
                  {playlists.map((playlist) => (
                    <SelectItem key={playlist.id} value={playlist.id}>
                      {playlist.name} ({playlist.songs.length} songs)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Merge Algorithm</Label>
              <Select value={mergeType} onValueChange={(value: any) => setMergeType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alternate">Alternate Merge</SelectItem>
                  <SelectItem value="rating">Rating Merge</SelectItem>
                  <SelectItem value="duration">Duration Merge</SelectItem>
                  <SelectItem value="shuffle">Shuffle Merge</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-muted/50 rounded-lg flex-1 mr-4">
              <div className="flex items-center space-x-2 mb-1">
                <mergeTypeInfo.icon className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-sm">{mergeTypeInfo.name}</span>
              </div>
              <p className="text-xs text-muted-foreground">{mergeTypeInfo.description}</p>
            </div>

            <Button
              onClick={handleMerge}
              disabled={merging || !selectedPlaylist1 || !selectedPlaylist2}
              className="min-w-[120px]"
            >
              {merging ? (
                <>
                  <Timer className="w-4 h-4 mr-2 animate-spin" />
                  Merging...
                </>
              ) : (
                <>
                  <Merge className="w-4 h-4 mr-2" />
                  Merge
                </>
              )}
            </Button>
          </div>

          {/* Progress Bar */}
          {merging && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Merge Progress</span>
                <span className="text-sm text-muted-foreground">{mergeProgress}%</span>
              </div>
              <Progress value={mergeProgress} className="h-2" />
            </div>
          )}

          {/* Merge Stats */}
          {mergeTime > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-lg font-bold text-green-500">{mergeTime.toFixed(2)}ms</div>
                <div className="text-xs text-muted-foreground">Merge Time</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-lg font-bold text-blue-500">{selectedPlaylist1?.songs.length || 0}</div>
                <div className="text-xs text-muted-foreground">Playlist 1 Songs</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-lg font-bold text-purple-500">{selectedPlaylist2?.songs.length || 0}</div>
                <div className="text-xs text-muted-foreground">Playlist 2 Songs</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-lg font-bold text-orange-500">{mergedPlaylist.length}</div>
                <div className="text-xs text-muted-foreground">Merged Songs</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Playlist 1 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div
                className={`w-4 h-4 rounded-full bg-gradient-to-r ${selectedPlaylist1?.color || "from-gray-400 to-gray-500"}`}
              ></div>
              <span>{selectedPlaylist1?.name || "Select Playlist 1"}</span>
            </CardTitle>
            <CardDescription>
              {selectedPlaylist1?.description} • {selectedPlaylist1?.songs.length || 0} songs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {selectedPlaylist1?.songs.map((song, index) => (
                  <div key={song.id} className="flex items-center space-x-3 p-2 rounded-lg border">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-medium text-xs">
                      {index + 1}
                    </div>
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                      <Music className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{song.title}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        <span className="truncate">{song.artist}</span>
                        <Clock className="w-3 h-3" />
                        <span>{song.duration}</span>
                      </div>
                    </div>
                    {song.rating && (
                      <Badge variant="secondary" className="flex items-center space-x-1">
                        <Star className="h-2 w-2 fill-current" />
                        <span className="text-xs">{song.rating}</span>
                      </Badge>
                    )}
                  </div>
                )) || (
                  <div className="text-center py-8 text-muted-foreground">
                    <Music className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Select a playlist to view songs</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Playlist 2 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div
                className={`w-4 h-4 rounded-full bg-gradient-to-r ${selectedPlaylist2?.color || "from-gray-400 to-gray-500"}`}
              ></div>
              <span>{selectedPlaylist2?.name || "Select Playlist 2"}</span>
            </CardTitle>
            <CardDescription>
              {selectedPlaylist2?.description} • {selectedPlaylist2?.songs.length || 0} songs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {selectedPlaylist2?.songs.map((song, index) => (
                  <div key={song.id} className="flex items-center space-x-3 p-2 rounded-lg border">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-medium text-xs">
                      {index + 1}
                    </div>
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Music className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{song.title}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        <span className="truncate">{song.artist}</span>
                        <Clock className="w-3 h-3" />
                        <span>{song.duration}</span>
                      </div>
                    </div>
                    {song.rating && (
                      <Badge variant="secondary" className="flex items-center space-x-1">
                        <Star className="h-2 w-2 fill-current" />
                        <span className="text-xs">{song.rating}</span>
                      </Badge>
                    )}
                  </div>
                )) || (
                  <div className="text-center py-8 text-muted-foreground">
                    <Music className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Select a playlist to view songs</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Merged Result */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-500 to-teal-500"></div>
                  <span>Merged Playlist</span>
                </CardTitle>
                <CardDescription>
                  Result of {mergeTypeInfo.name.toLowerCase()} • {mergedPlaylist.length} songs
                </CardDescription>
              </div>
              {mergedPlaylist.length > 0 && (
                <Dialog open={isSaveDialogOpen} onValueChange={setIsSaveDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Save Merged Playlist</DialogTitle>
                      <DialogDescription>
                        Give your merged playlist a name to save it to your collection
                      </DialogDescription>
                    </DialogHeader>
                    <div>
                      <Label htmlFor="playlist-name">Playlist Name</Label>
                      <Input
                        id="playlist-name"
                        value={newPlaylistName}
                        onChange={(e) => setNewPlaylistName(e.target.value)}
                        placeholder="Enter playlist name"
                      />
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsSaveDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleSavePlaylist}>Save Playlist</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {mergedPlaylist.length > 0 ? (
                  mergedPlaylist.map((song, index) => (
                    <div key={`${song.id}-${index}`} className="flex items-center space-x-3 p-2 rounded-lg border">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary font-medium text-xs">
                        {index + 1}
                      </div>
                      <div
                        className={`w-8 h-8 rounded bg-gradient-to-br ${
                          song.playlistSource === "Playlist 1"
                            ? "from-red-500 to-orange-500"
                            : "from-blue-500 to-purple-500"
                        } flex items-center justify-center`}
                      >
                        <Music className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="font-medium text-sm truncate">{song.title}</p>
                          {song.playlistSource && (
                            <Badge variant="outline" className="text-xs">
                              {song.playlistSource === "Playlist 1" ? "P1" : "P2"}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <User className="w-3 h-3" />
                          <span className="truncate">{song.artist}</span>
                          <Clock className="w-3 h-3" />
                          <span>{song.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        {song.rating && (
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <Star className="h-2 w-2 fill-current" />
                            <span className="text-xs">{song.rating}</span>
                          </Badge>
                        )}
                        <Button size="sm" variant="ghost">
                          <Play className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Merge className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Merged playlist will appear here</p>
                    <p className="text-xs">Select playlists and click merge</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Merge Algorithms Info */}
      <Card>
        <CardHeader>
          <CardTitle>Merge Algorithms</CardTitle>
          <CardDescription>Understanding different playlist merging strategies</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <ArrowRight className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Alternate</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Takes one song from each playlist alternately, creating a balanced mix
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-6 h-6 text-yellow-500" />
                <span className="font-medium">Rating</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Combines and sorts by rating, putting highest rated songs first
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-6 h-6 text-green-500" />
                <span className="font-medium">Duration</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Sorts combined playlist by song duration for flow optimization
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Shuffle className="w-6 h-6 text-purple-500" />
                <span className="font-medium">Shuffle</span>
              </div>
              <p className="text-sm text-muted-foreground">Randomly mixes songs from both playlists for variety</p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Merge className="w-5 h-5 text-orange-500" />
              <span className="font-medium">Merge Features</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Visual source tracking (P1/P2 badges)</li>
              <li>• Multiple merge algorithms with different strategies</li>
              <li>• Real-time merge performance measurement</li>
              <li>• Save merged playlists to your collection</li>
              <li>• Preserve original playlist metadata</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
