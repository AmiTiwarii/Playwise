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
import { Slider } from "@/components/ui/slider"
import { Star, Music, Search, Plus, Trash2, Filter, TreePine, User, Clock, Play, Edit } from "lucide-react"
import {
  fetchRatedSongs,
  updateSongRating,
  deleteSongFromRatings,
  addSongWithRating,
  SongRatingBST,
  type RatedSong,
} from "@/data/song-rating-tree-data"
import type { JSX } from "react/jsx-runtime"

export function SongRatingTree() {
  const [songs, setSongs] = useState<RatedSong[]>([])
  const [filteredSongs, setFilteredSongs] = useState<RatedSong[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [ratingRange, setRatingRange] = useState([1, 5])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [bst] = useState(new SongRatingBST())
  const [treeStructure, setTreeStructure] = useState<any>(null)

  // New song form state
  const [newSong, setNewSong] = useState({
    title: "",
    artist: "",
    duration: "",
    rating: 5,
    genre: "",
  })

  useEffect(() => {
    loadSongs()
  }, [])

  useEffect(() => {
    filterSongs()
  }, [songs, selectedRating, searchTerm, ratingRange])

  const loadSongs = async () => {
    setLoading(true)
    try {
      const songsData = await fetchRatedSongs()
      setSongs(songsData)

      // Build BST
      bst.root = null // Clear existing tree
      songsData.forEach((song) => bst.insert(song))
      setTreeStructure(bst.getTreeStructure())
    } catch (error) {
      console.error("Failed to load songs:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterSongs = () => {
    let filtered = songs

    // Filter by rating range
    filtered = bst.getRatingRange(ratingRange[0], ratingRange[1])

    // Filter by specific rating if selected
    if (selectedRating !== null) {
      filtered = bst.searchByRating(selectedRating)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (song) =>
          song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
          song.genre?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredSongs(filtered)
  }

  const handleRatingUpdate = async (songId: string, newRating: number) => {
    try {
      await updateSongRating(songId, newRating)

      // Update local state
      const updatedSongs = songs.map((song) => (song.id === songId ? { ...song, rating: newRating } : song))
      setSongs(updatedSongs)

      // Rebuild BST
      bst.root = null
      updatedSongs.forEach((song) => bst.insert(song))
      setTreeStructure(bst.getTreeStructure())
    } catch (error) {
      console.error("Failed to update rating:", error)
    }
  }

  const handleDeleteSong = async (songId: string) => {
    try {
      await deleteSongFromRatings(songId)

      // Update local state
      const updatedSongs = songs.filter((song) => song.id !== songId)
      setSongs(updatedSongs)

      // Rebuild BST
      bst.root = null
      updatedSongs.forEach((song) => bst.insert(song))
      setTreeStructure(bst.getTreeStructure())
    } catch (error) {
      console.error("Failed to delete song:", error)
    }
  }

  const handleAddSong = async () => {
    if (!newSong.title || !newSong.artist || !newSong.duration) return

    try {
      const addedSong = await addSongWithRating(newSong)

      // Update local state
      const updatedSongs = [...songs, addedSong]
      setSongs(updatedSongs)

      // Add to BST
      bst.insert(addedSong)
      setTreeStructure(bst.getTreeStructure())

      // Reset form
      setNewSong({
        title: "",
        artist: "",
        duration: "",
        rating: 5,
        genre: "",
      })
      setIsAddDialogOpen(false)
    } catch (error) {
      console.error("Failed to add song:", error)
    }
  }

  const getRatingStats = () => {
    const stats = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    songs.forEach((song) => {
      stats[song.rating as keyof typeof stats]++
    })
    return stats
  }

  const renderTreeNode = (node: any, level = 0): JSX.Element | null => {
    if (!node) return null

    const hasChildren = node.left || node.right

    return (
      <div className="flex flex-col items-center" key={node.song.id}>
        <div
          className={`p-3 rounded-lg border-2 bg-card text-center min-w-[140px] ${
            level === 0 ? "border-primary bg-primary/10" : "border-muted"
          }`}
        >
          <div className="flex items-center justify-center mb-2">
            <Star className="w-4 h-4 fill-current text-yellow-500 mr-1" />
            <span className="font-bold text-lg">{node.song.rating}</span>
          </div>
          <div className="text-sm font-medium truncate max-w-[120px]" title={node.song.title}>
            {node.song.title}
          </div>
          <div className="text-xs text-muted-foreground truncate max-w-[120px]" title={node.song.artist}>
            {node.song.artist}
          </div>
        </div>

        {hasChildren && (
          <div className="flex items-start justify-center mt-6 space-x-16">
            <div className="flex flex-col items-center">
              {node.left && (
                <>
                  <div className="w-px h-6 bg-border"></div>
                  <div className="text-xs text-muted-foreground mb-3 bg-muted px-2 py-1 rounded">Left (≤)</div>
                  {renderTreeNode(node.left, level + 1)}
                </>
              )}
            </div>
            <div className="flex flex-col items-center">
              {node.right && (
                <>
                  <div className="w-px h-6 bg-border"></div>
                  <div className="text-xs text-muted-foreground mb-3 bg-muted px-2 py-1 rounded">Right (&gt;)</div>
                  {renderTreeNode(node.right, level + 1)}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const ratingStats = getRatingStats()

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <TreePine className="w-8 h-8" />
            <span>Song Rating Tree</span>
          </h1>
          <p className="text-muted-foreground">Binary Search Tree for efficient song rating management</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Song
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Song with Rating</DialogTitle>
              <DialogDescription>Add a song to the rating tree</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Song Title</Label>
                <Input
                  id="title"
                  value={newSong.title}
                  onChange={(e) => setNewSong((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter song title"
                />
              </div>
              <div>
                <Label htmlFor="artist">Artist</Label>
                <Input
                  id="artist"
                  value={newSong.artist}
                  onChange={(e) => setNewSong((prev) => ({ ...prev, artist: e.target.value }))}
                  placeholder="Enter artist name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={newSong.duration}
                    onChange={(e) => setNewSong((prev) => ({ ...prev, duration: e.target.value }))}
                    placeholder="3:45"
                  />
                </div>
                <div>
                  <Label htmlFor="genre">Genre</Label>
                  <Input
                    id="genre"
                    value={newSong.genre}
                    onChange={(e) => setNewSong((prev) => ({ ...prev, genre: e.target.value }))}
                    placeholder="Rock, Pop, etc."
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="rating">Rating: {newSong.rating} stars</Label>
                <Slider
                  id="rating"
                  min={1}
                  max={5}
                  step={1}
                  value={[newSong.rating]}
                  onValueChange={(value) => setNewSong((prev) => ({ ...prev, rating: value[0] }))}
                  className="mt-2"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddSong}>Add Song</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[5, 4, 3, 2, 1].map((rating) => (
          <Card
            key={rating}
            className="cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => setSelectedRating(selectedRating === rating ? null : rating)}
          >
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-5 h-5 fill-current text-yellow-500 mr-1" />
                <span className="font-bold">{rating}</span>
              </div>
              <div className="text-2xl font-bold">{ratingStats[rating as keyof typeof ratingStats]}</div>
              <div className="text-xs text-muted-foreground">songs</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Filters and Song List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filters & Songs</span>
            </CardTitle>
            <CardDescription>Filter and browse your rated songs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search */}
            <div>
              <Label htmlFor="search">Search Songs</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by title, artist, or genre"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Rating Range */}
            <div>
              <Label>
                Rating Range: {ratingRange[0]} - {ratingRange[1]} stars
              </Label>
              <Slider min={1} max={5} step={1} value={ratingRange} onValueChange={setRatingRange} className="mt-2" />
            </div>

            {/* Specific Rating Filter */}
            <div>
              <Label>Filter by Specific Rating</Label>
              <Select
                value={selectedRating?.toString() || "all"}
                onValueChange={(value) => setSelectedRating(value === "all" ? null : Number.parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All ratings" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All ratings</SelectItem>
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <SelectItem key={rating} value={rating.toString()}>
                      {rating} star{rating > 1 ? "s" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Song List */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Songs ({filteredSongs.length})</Label>
                {selectedRating && (
                  <Button size="sm" variant="outline" onClick={() => setSelectedRating(null)}>
                    Clear Filter
                  </Button>
                )}
              </div>
              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {filteredSongs.map((song) => (
                    <div key={song.id} className="p-3 rounded-lg border hover:bg-muted/50 transition-colors group">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                          <Music className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{song.title}</p>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span className="truncate">{song.artist}</span>
                            <Clock className="w-3 h-3" />
                            <span>{song.duration}</span>
                          </div>
                          {song.genre && (
                            <Badge variant="outline" className="text-xs mt-1">
                              {song.genre}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{song.rating}</span>
                          </Badge>
                          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button size="sm" variant="ghost">
                              <Play className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => handleDeleteSong(song.id)}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>

        {/* BST Visualization */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TreePine className="w-5 h-5" />
              <span>Binary Search Tree Visualization</span>
            </CardTitle>
            <CardDescription>
              Visual representation of songs organized by rating (left ≤ rating, right &gt; rating)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {treeStructure ? (
              <div className="w-full">
                <ScrollArea className="h-[800px] w-full">
                  <div className="p-8 min-w-[1200px] flex justify-center">{renderTreeNode(treeStructure)}</div>
                </ScrollArea>
                <div className="mt-4 text-center text-sm text-muted-foreground">
                  Scroll horizontally and vertically to explore the full tree structure
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <TreePine className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No songs in the tree</p>
                <p>Add some rated songs to see the BST visualization</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* BST Operations Info */}
      <Card>
        <CardHeader>
          <CardTitle>Binary Search Tree Operations</CardTitle>
          <CardDescription>Understanding the song rating BST structure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Plus className="w-6 h-6 text-green-500" />
                <span className="font-medium">Insert</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Songs are inserted based on rating. Lower ratings go left, higher ratings go right.
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Search className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Search</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Find songs by rating efficiently with O(log n) average time complexity.
              </p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Trash2 className="w-6 h-6 text-red-500" />
                <span className="font-medium">Delete</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Remove songs while maintaining BST properties and structure.
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TreePine className="w-5 h-5 text-green-500" />
              <span className="font-medium">BST Properties</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Left subtree contains songs with rating ≤ current node</li>
              <li>• Right subtree contains songs with rating &gt; current node</li>
              <li>• In-order traversal gives songs sorted by rating</li>
              <li>• Average search/insert/delete: O(log n)</li>
              <li>• Total songs in tree: {songs.length}</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
