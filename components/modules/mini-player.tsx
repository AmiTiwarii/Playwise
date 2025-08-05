"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Shuffle,
  Repeat,
  Music,
  Star,
  ChevronUp,
  ChevronDown,
} from "lucide-react"

interface QueueSong {
  id: string
  title: string
  artist: string
  duration: string
  rating?: number
}

// Dummy queue data - in real app this would come from global state/context
const dummyQueue: QueueSong[] = [
  { id: "1", title: "Bohemian Rhapsody", artist: "Queen", duration: "5:55", rating: 5 },
  { id: "2", title: "Stairway to Heaven", artist: "Led Zeppelin", duration: "8:02", rating: 5 },
  { id: "3", title: "Hotel California", artist: "Eagles", duration: "6:30", rating: 5 },
  { id: "4", title: "Imagine", artist: "John Lennon", duration: "3:07", rating: 5 },
  { id: "5", title: "Sweet Child O' Mine", artist: "Guns N' Roses", duration: "5:03", rating: 5 },
]

export function MiniPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [queue, setQueue] = useState<QueueSong[]>(dummyQueue.slice(0, 5)) // Only show 5 preloaded songs
  const [isVisible, setIsVisible] = useState(true)
  const [isCollapsed, setIsCollapsed] = useState(false)

  const currentSong = queue[currentSongIndex]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext()
            return 0
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentSongIndex])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleNext = () => {
    if (currentSongIndex < queue.length - 1) {
      setCurrentSongIndex((prev) => prev + 1)
      setProgress(0)

      // Simulate loading next song when we're near the end of queue
      if (currentSongIndex === queue.length - 2) {
        // In real app, this would load the next song from the full playlist
        console.log("Loading next song dynamically...")
      }
    } else {
      setIsPlaying(false)
      setProgress(0)
    }
  }

  const handlePrevious = () => {
    if (currentSongIndex > 0) {
      setCurrentSongIndex((prev) => prev - 1)
      setProgress(0)
    }
  }

  if (!isVisible || !currentSong) return null

  return (
    <Card
      className={`fixed bottom-0 left-0 right-0 z-50 rounded-none border-t border-l-0 border-r-0 border-b-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-transform duration-300 ${isCollapsed ? "translate-y-full" : "translate-y-0"}`}
    >
      {/* Toggle Button */}
      <Button
        size="sm"
        variant="ghost"
        className="absolute -top-10 right-4 bg-background/80 backdrop-blur border"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? (
          <>
            <ChevronUp className="w-4 h-4 mr-1" />
            Show Player
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4 mr-1" />
            Hide Player
          </>
        )}
      </Button>

      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          {/* Current Song Info */}
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
              <Music className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium truncate">{currentSong.title}</p>
              <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
            </div>
            {currentSong.rating && (
              <Badge variant="secondary" className="flex items-center space-x-1 flex-shrink-0">
                <Star className="h-3 w-3 fill-current" />
                <span>{currentSong.rating}</span>
              </Badge>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="ghost">
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={handlePrevious}>
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button size="sm" onClick={handlePlayPause}>
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button size="sm" variant="ghost" onClick={handleNext}>
              <SkipForward className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost">
              <Repeat className="w-4 h-4" />
            </Button>
          </div>

          {/* Progress */}
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {Math.floor((progress * 3.55) / 100)}:
              {String(Math.floor(((progress * 3.55) % 100) * 0.6)).padStart(2, "0")}
            </span>
            <Progress value={progress} className="flex-1" />
            <span className="text-xs text-muted-foreground whitespace-nowrap">{currentSong.duration}</span>
          </div>

          {/* Volume & Queue Info */}
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="ghost">
              <Volume2 className="w-4 h-4" />
            </Button>
            <div className="text-xs text-muted-foreground">
              {currentSongIndex + 1}/{queue.length}
            </div>
          </div>
        </div>

        {/* Memory Efficient Queue Preview */}
        <div className="mt-3 pt-3 border-t">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">QUEUE (Memory Efficient - 5 Songs)</span>
            <span className="text-xs text-muted-foreground">Next songs load dynamically</span>
          </div>
          <div className="flex space-x-2 overflow-x-auto">
            {queue.map((song, index) => (
              <div
                key={song.id}
                className={`flex-shrink-0 p-2 rounded border text-xs min-w-[120px] cursor-pointer transition-colors ${
                  index === currentSongIndex
                    ? "bg-primary/10 border-primary"
                    : index < currentSongIndex
                      ? "bg-muted/50 opacity-50"
                      : "hover:bg-muted/50"
                }`}
                onClick={() => setCurrentSongIndex(index)}
              >
                <p className="font-medium truncate">{song.title}</p>
                <p className="text-muted-foreground truncate">{song.artist}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
