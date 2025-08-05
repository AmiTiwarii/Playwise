"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import {
  BarChart3,
  Music,
  Clock,
  User,
  Star,
  Download,
  RefreshCw,
  Camera,
  FileText,
  Database,
  TrendingUp,
  Disc,
  HardDrive,
  Calendar,
} from "lucide-react"
import {
  fetchSystemSnapshot,
  exportSnapshot,
  generateVisualSnapshot,
  type SystemSnapshotType,
} from "@/data/system-snapshot-data"

export function SystemSnapshot() {
  const [snapshot, setSnapshot] = useState<SystemSnapshotType | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [generatingVisual, setGeneratingVisual] = useState(false)

  useEffect(() => {
    loadSnapshot()
  }, [])

  const loadSnapshot = async () => {
    setLoading(true)
    try {
      const snapshotData = await fetchSystemSnapshot()
      setSnapshot(snapshotData)
    } catch (error) {
      console.error("Failed to load snapshot:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    try {
      const snapshotData = await fetchSystemSnapshot()
      setSnapshot(snapshotData)
    } catch (error) {
      console.error("Failed to refresh snapshot:", error)
    } finally {
      setRefreshing(false)
    }
  }

  const handleExport = async (format: "json" | "csv") => {
    setExporting(true)
    try {
      const { data, filename } = await exportSnapshot(format)

      // Create and trigger download
      const blob = new Blob([data], {
        type: format === "json" ? "application/json" : "text/csv",
      })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Failed to export snapshot:", error)
    } finally {
      setExporting(false)
    }
  }

  const handleGenerateVisual = async () => {
    setGeneratingVisual(true)
    try {
      const imageUrl = await generateVisualSnapshot()

      // Open in new window or trigger download
      const a = document.createElement("a")
      a.href = imageUrl
      a.download = `playwise-visual-snapshot-${new Date().toISOString().split("T")[0]}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    } catch (error) {
      console.error("Failed to generate visual snapshot:", error)
    } finally {
      setGeneratingVisual(false)
    }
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
            <Skeleton className="h-4 w-96" />
          </div>
          <div className="flex space-x-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-4 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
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

  if (!snapshot) return null

  return (
    <div className="p-6 space-y-6 pb-32">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <BarChart3 className="w-8 h-8" />
            <span>System Snapshot</span>
          </h1>
          <p className="text-muted-foreground">Live statistics and analytics of your PlayWise system</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </Button>
          <Button variant="outline" onClick={() => handleExport("json")} disabled={exporting}>
            <Download className="w-4 h-4 mr-2" />
            Export JSON
          </Button>
          <Button variant="outline" onClick={() => handleExport("csv")} disabled={exporting}>
            <FileText className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={handleGenerateVisual} disabled={generatingVisual}>
            <Camera className="w-4 h-4 mr-2" />
            {generatingVisual ? "Generating..." : "Visual Snapshot"}
          </Button>
        </div>
      </div>

      {/* System Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Music className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-2xl font-bold">{snapshot.stats.totalSongs}</div>
            <div className="text-xs text-muted-foreground">Total Songs</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Disc className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-2xl font-bold">{snapshot.stats.totalPlaylists}</div>
            <div className="text-xs text-muted-foreground">Playlists</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-2xl font-bold">{snapshot.stats.totalPlaytime}</div>
            <div className="text-xs text-muted-foreground">Total Playtime</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Star className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-2xl font-bold">{snapshot.stats.averageRating}</div>
            <div className="text-xs text-muted-foreground">Avg Rating</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <HardDrive className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-2xl font-bold">{snapshot.stats.totalStorage}</div>
            <div className="text-xs text-muted-foreground">Storage Used</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Calendar className="w-5 h-5 text-teal-500" />
            </div>
            <div className="text-2xl font-bold">{new Date(snapshot.stats.lastUpdated).toLocaleDateString()}</div>
            <div className="text-xs text-muted-foreground">Last Updated</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 5 Longest Songs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Top 5 Longest Songs</span>
            </CardTitle>
            <CardDescription>Songs with the longest duration in your library</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {snapshot.longestSongs.map((song, index) => (
                <div key={song.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-medium text-sm">
                    {index + 1}
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Music className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{song.title}</p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span className="truncate">{song.artist}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{song.duration}</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Most Recently Played */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Most Recently Played</span>
            </CardTitle>
            <CardDescription>Your latest listening activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {snapshot.recentSongs.map((song, index) => (
                <div key={song.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                    <Music className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{song.title}</p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span className="truncate">{song.artist}</span>
                      <span>•</span>
                      <span>{song.duration}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{song.playedAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Star className="w-5 h-5" />
            <span>Song Count by Rating</span>
          </CardTitle>
          <CardDescription>Distribution of songs across different rating levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {snapshot.ratingDistribution.map((item) => (
              <div key={item.rating} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < item.rating ? "fill-current text-yellow-500" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-medium">
                      {item.rating} Star{item.rating > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{item.count} songs</span>
                    <Badge variant="outline">{item.percentage}%</Badge>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Genre Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="w-5 h-5" />
            <span>Genre Distribution</span>
          </CardTitle>
          <CardDescription>Breakdown of your music library by genre</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {snapshot.genreDistribution.map((genre) => (
              <div key={genre.genre} className="p-4 rounded-lg border">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${genre.color}`}></div>
                  <span className="font-medium">{genre.genre}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Songs</span>
                    <span className="font-medium">{genre.count}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Percentage</span>
                    <Badge variant="outline">{genre.percentage}%</Badge>
                  </div>
                  <Progress value={genre.percentage} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Snapshot Info */}
      <Card>
        <CardHeader>
          <CardTitle>Snapshot Information</CardTitle>
          <CardDescription>Details about this system snapshot</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Snapshot Timestamp</span>
                <span className="text-sm text-muted-foreground">{new Date(snapshot.timestamp).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Data Points Collected</span>
                <span className="text-sm text-muted-foreground">
                  {snapshot.stats.totalSongs +
                    snapshot.stats.totalPlaylists +
                    snapshot.ratingDistribution.length +
                    snapshot.genreDistribution.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Export Formats</span>
                <div className="flex space-x-2">
                  <Badge variant="outline">JSON</Badge>
                  <Badge variant="outline">CSV</Badge>
                  <Badge variant="outline">Visual</Badge>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-500" />
                <span className="font-medium">Snapshot Features</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time system statistics</li>
                <li>• Top songs and recent activity tracking</li>
                <li>• Rating and genre distribution analysis</li>
                <li>• Multiple export formats (JSON, CSV, Visual)</li>
                <li>• Automated snapshot generation</li>
                <li>• Historical data comparison</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
