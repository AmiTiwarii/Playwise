"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { History, Undo2, Music, Star, Clock, User, Trash2, Play, AlertCircle } from "lucide-react"
import {
  fetchPlaybackHistory,
  undoLastPlay,
  clearHistory,
  PlaybackHistoryStack,
  type HistoryEntry,
} from "@/data/playback-history-data"

export function PlaybackHistory() {
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [undoLoading, setUndoLoading] = useState(false)
  const [clearLoading, setClearLoading] = useState(false)
  const [lastUndoEntry, setLastUndoEntry] = useState<HistoryEntry | null>(null)

  const historyStack = new PlaybackHistoryStack()

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    setLoading(true)
    try {
      const history = await fetchPlaybackHistory()
      setHistoryEntries(history)

      // Populate the stack
      history.reverse().forEach((entry) => historyStack.push(entry))
    } catch (error) {
      console.error("Failed to load history:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleUndoLastPlay = async () => {
    if (historyEntries.length === 0) return

    setUndoLoading(true)
    try {
      const undoneEntry = await undoLastPlay()
      if (undoneEntry) {
        setHistoryEntries((prev) => prev.slice(1)) // Remove first entry
        setLastUndoEntry(undoneEntry)

        // Remove from stack
        historyStack.pop()

        // Clear the undo notification after 5 seconds
        setTimeout(() => setLastUndoEntry(null), 5000)
      }
    } catch (error) {
      console.error("Failed to undo last play:", error)
    } finally {
      setUndoLoading(false)
    }
  }

  const handleClearHistory = async () => {
    setClearLoading(true)
    try {
      await clearHistory()
      setHistoryEntries([])
      historyStack.clear()
    } catch (error) {
      console.error("Failed to clear history:", error)
    } finally {
      setClearLoading(false)
    }
  }

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`
    return `${days} day${days > 1 ? "s" : ""} ago`
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
          <div className="flex space-x-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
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

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <History className="w-8 h-8" />
            <span>Playback History</span>
          </h1>
          <p className="text-muted-foreground">Stack-based history with undo functionality (Ctrl+Z style)</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleUndoLastPlay} disabled={undoLoading || historyEntries.length === 0}>
            <Undo2 className="w-4 h-4 mr-2" />
            {undoLoading ? "Undoing..." : "Undo Last Play"}
          </Button>
          <Button
            variant="destructive"
            onClick={handleClearHistory}
            disabled={clearLoading || historyEntries.length === 0}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            {clearLoading ? "Clearing..." : "Clear History"}
          </Button>
        </div>
      </div>

      {/* Undo Notification */}
      {lastUndoEntry && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Undid playback of "{lastUndoEntry.song.title}" by {lastUndoEntry.song.artist}
          </AlertDescription>
        </Alert>
      )}

      {/* Stack Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-6 h-6 border-2 border-primary rounded flex items-center justify-center">
              <span className="text-xs font-bold">S</span>
            </div>
            <span>History Stack</span>
          </CardTitle>
          <CardDescription>Most recent plays at the top (LIFO - Last In, First Out)</CardDescription>
        </CardHeader>
        <CardContent>
          {historyEntries.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <History className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No playback history</p>
              <p>Start playing some music to see your history here</p>
            </div>
          ) : (
            <ScrollArea className="h-[600px]">
              <div className="space-y-2">
                {historyEntries.map((entry, index) => (
                  <div
                    key={entry.id}
                    className="relative flex items-center space-x-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors group"
                  >
                    {/* Stack Position Indicator */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          index === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index === 0 ? "TOP" : index + 1}
                      </div>
                      {index < historyEntries.length - 1 && <div className="w-0.5 h-8 bg-border mt-2"></div>}
                    </div>

                    {/* Song Info */}
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                      <Music className="w-5 h-5 text-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-medium truncate">{entry.song.title}</p>
                        {entry.song.rating && (
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{entry.song.rating}</span>
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span className="truncate">{entry.song.artist}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{entry.song.duration}</span>
                        </div>
                        <span>{formatTimeAgo(entry.timestamp)}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="ghost">
                        <Play className="w-4 h-4" />
                      </Button>
                      {index === 0 && (
                        <Button size="sm" variant="ghost" onClick={handleUndoLastPlay} disabled={undoLoading}>
                          <Undo2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    {/* Stack Indicator for Top Item */}
                    {index === 0 && (
                      <div className="absolute -top-2 -right-2">
                        <Badge variant="default" className="text-xs">
                          Last Played
                        </Badge>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Stack Operations Info */}
      <Card>
        <CardHeader>
          <CardTitle>Stack Operations</CardTitle>
          <CardDescription>Understanding the playback history stack</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">+</span>
                </div>
                <span className="font-medium">Push</span>
              </div>
              <p className="text-sm text-muted-foreground">New songs are added to the top of the stack when played</p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Undo2 className="w-6 h-6 text-blue-500" />
                <span className="font-medium">Pop (Undo)</span>
              </div>
              <p className="text-sm text-muted-foreground">Remove the most recently played song from history</p>
            </div>

            <div className="p-4 rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">?</span>
                </div>
                <span className="font-medium">Peek</span>
              </div>
              <p className="text-sm text-muted-foreground">View the most recent song without removing it</p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="w-5 h-5 text-blue-500" />
              <span className="font-medium">Stack Properties</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• LIFO (Last In, First Out) structure</li>
              <li>• Maximum capacity: 100 entries</li>
              <li>• Current size: {historyEntries.length} entries</li>
              <li>• Undo operation removes from top (most recent)</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
