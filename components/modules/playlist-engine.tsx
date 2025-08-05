"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Music, Trash2, GripVertical, RotateCcw, Play, Star, Clock, User } from "lucide-react"
import {
  fetchPlaylists,
  createPlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  fetchAvailableSongs,
  DoublyLinkedPlaylist,
  type Playlist,
  type Song,
} from "@/data/playlist-engine-data"

export function PlaylistEngine() {
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null)
  const [availableSongs, setAvailableSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isAddSongDialogOpen, setIsAddSongDialogOpen] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState("")
  const [newPlaylistDescription, setNewPlaylistDescription] = useState("")

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [playlistsData, songsData] = await Promise.all([fetchPlaylists(), fetchAvailableSongs()])
      setPlaylists(playlistsData)
      setAvailableSongs(songsData)
      if (playlistsData.length > 0) {
        setSelectedPlaylist(playlistsData[0])
      }
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return

    try {
      const newPlaylist = await createPlaylist(newPlaylistName, newPlaylistDescription)
      setPlaylists((prev) => [...prev, newPlaylist])
      setSelectedPlaylist(newPlaylist)
      setNewPlaylistName("")
      setNewPlaylistDescription("")
      setIsCreateDialogOpen(false)
    } catch (error) {
      console.error("Failed to create playlist:", error)
    }
  }

  const handleAddSong = async (song: Song) => {
    if (!selectedPlaylist) return

    try {
      await addSongToPlaylist(selectedPlaylist.id, song)
      const updatedPlaylist = {
        ...selectedPlaylist,
        songs: [...selectedPlaylist.songs, song],
      }
      setSelectedPlaylist(updatedPlaylist)
      setPlaylists((prev) => prev.map((p) => (p.id === selectedPlaylist.id ? updatedPlaylist : p)))
      setIsAddSongDialogOpen(false)
    } catch (error) {
      console.error("Failed to add song:", error)
    }
  }

  const handleRemoveSong = async (songId: string) => {
    if (!selectedPlaylist) return

    try {
      await removeSongFromPlaylist(selectedPlaylist.id, songId)
      const updatedPlaylist = {
        ...selectedPlaylist,
        songs: selectedPlaylist.songs.filter((s) => s.id !== songId),
      }
      setSelectedPlaylist(updatedPlaylist)
      setPlaylists((prev) => prev.map((p) => (p.id === selectedPlaylist.id ? updatedPlaylist : p)))
    } catch (error) {
      console.error("Failed to remove song:", error)
    }
  }

  const handleReversePlaylist = () => {
    if (!selectedPlaylist) return

    const dll = new DoublyLinkedPlaylist()
    selectedPlaylist.songs.forEach((song) => dll.addSong(song))
    dll.reverse()

    const reversedSongs = dll.toArray()
    const updatedPlaylist = {
      ...selectedPlaylist,
      songs: reversedSongs,
    }
    setSelectedPlaylist(updatedPlaylist)
    setPlaylists((prev) => prev.map((p) => (p.id === selectedPlaylist.id ? updatedPlaylist : p)))
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Playlist Engine</h1>
          <p className="text-muted-foreground">Create and manage your playlists with doubly-linked list structure</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Playlist
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Playlist</DialogTitle>
              <DialogDescription>Add a new playlist to your collection</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Playlist Name</Label>
                <Input
                  id="name"
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  placeholder="Enter playlist name"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newPlaylistDescription}
                  onChange={(e) => setNewPlaylistDescription(e.target.value)}
                  placeholder="Enter playlist description"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreatePlaylist}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Playlists List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Playlists</CardTitle>
            <CardDescription>Select a playlist to manage</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {playlists.map((playlist) => (
                  <div
                    key={playlist.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedPlaylist?.id === playlist.id ? "bg-primary/10 border-primary" : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedPlaylist(playlist)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <Music className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{playlist.name}</p>
                        <p className="text-sm text-muted-foreground">{playlist.songs.length} songs</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Selected Playlist */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Music className="w-5 h-5" />
                  <span>{selectedPlaylist?.name || "Select a Playlist"}</span>
                </CardTitle>
                <CardDescription>{selectedPlaylist?.description}</CardDescription>
              </div>
              {selectedPlaylist && (
                <div className="flex space-x-2">
                  <Dialog open={isAddSongDialogOpen} onOpenChange={setIsAddSongDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Song
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Song to Playlist</DialogTitle>
                        <DialogDescription>Choose a song to add to your playlist</DialogDescription>
                      </DialogHeader>
                      <ScrollArea className="h-[300px]">
                        <div className="space-y-2">
                          {availableSongs
                            .filter((song) => !selectedPlaylist.songs.some((s) => s.id === song.id))
                            .map((song) => (
                              <div
                                key={song.id}
                                className="p-3 rounded-lg border hover:bg-muted/50 cursor-pointer"
                                onClick={() => handleAddSong(song)}
                              >
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                                    <Music className="w-4 h-4 text-white" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium truncate">{song.title}</p>
                                    <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    {song.rating && (
                                      <Badge variant="secondary" className="flex items-center space-x-1">
                                        <Star className="h-3 w-3 fill-current" />
                                        <span>{song.rating}</span>
                                      </Badge>
                                    )}
                                    <span className="text-sm text-muted-foreground">{song.duration}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </ScrollArea>
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" variant="outline" onClick={handleReversePlaylist}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reverse
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {selectedPlaylist ? (
              <div className="space-y-3">
                {selectedPlaylist.songs.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No songs in this playlist yet</p>
                    <p className="text-sm">Add some songs to get started</p>
                  </div>
                ) : (
                  selectedPlaylist.songs.map((song, index) => (
                    <div
                      key={song.id}
                      className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex items-center space-x-3 flex-1">
                        <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-medium text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{song.title}</p>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span className="truncate">{song.artist}</span>
                            <Clock className="w-3 h-3" />
                            <span>{song.duration}</span>
                          </div>
                        </div>
                        {song.rating && (
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{song.rating}</span>
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="ghost">
                          <Play className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleRemoveSong(song.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Select a playlist to view its contents</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Doubly Linked List Visualization */}
      {selectedPlaylist && selectedPlaylist.songs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Doubly Linked List Visualization</CardTitle>
            <CardDescription>Visual representation of your playlist structure</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="w-full">
              <div className="flex items-center space-x-4 p-4 min-w-max">
                <div className="text-sm text-muted-foreground">HEAD</div>
                {selectedPlaylist.songs.map((song, index) => (
                  <div key={song.id} className="flex items-center space-x-2">
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-16 border-2 border-primary rounded-lg flex flex-col items-center justify-center bg-primary/5 p-2">
                        <div className="text-xs font-medium truncate w-full text-center">{song.title}</div>
                        <div className="text-xs text-muted-foreground truncate w-full text-center">{song.artist}</div>
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        {index > 0 && <div className="w-2 h-0.5 bg-muted-foreground"></div>}
                        <div className="text-xs text-muted-foreground">prev</div>
                        <div className="text-xs text-muted-foreground">next</div>
                        {index < selectedPlaylist.songs.length - 1 && (
                          <div className="w-2 h-0.5 bg-muted-foreground"></div>
                        )}
                      </div>
                    </div>
                    {index < selectedPlaylist.songs.length - 1 && (
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-0.5 bg-primary"></div>
                        <div className="w-8 h-0.5 bg-primary mt-1"></div>
                      </div>
                    )}
                  </div>
                ))}
                <div className="text-sm text-muted-foreground">TAIL</div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
