"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Music, Clock, Star, TrendingUp, ListMusic, History, Search, ArrowUpDown, BarChart3 } from "lucide-react"
import { useEffect, useState } from "react"
import {
  fetchDashboardStats,
  fetchTopRatedSongs,
  fetchRecentlyPlayed,
  type DashboardStats,
  type TopRatedSong,
  type RecentlyPlayed,
} from "@/data/home-dashboard-data"

interface HomeDashboardProps {
  onNavigate: (module: string) => void
}

export function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  const [stats, setStats] = useState<DashboardStats>({
    totalPlaylists: 0,
    totalSongs: 0,
    totalPlaytime: "0:00",
    averageRating: 0,
  })
  const [topRatedSongs, setTopRatedSongs] = useState<TopRatedSong[]>([])
  const [recentlyPlayed, setRecentlyPlayed] = useState<RecentlyPlayed[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true)
      setError(null)
      try {
        const results = await Promise.allSettled([
          fetchDashboardStats(),
          fetchTopRatedSongs(),
          fetchRecentlyPlayed(),
        ])

        results.forEach((result, index) => {
          if (result.status === "fulfilled") {
            switch (index) {
              case 0:
                setStats(result.value as DashboardStats)
                break
              case 1:
                setTopRatedSongs(result.value as TopRatedSong[])
                break
              case 2:
                setRecentlyPlayed(result.value as RecentlyPlayed[])
                break
            }
          } else {
            console.error(`Failed to load data:`, result.reason)
          }
        })
      } catch (error) {
        console.error("Failed to load dashboard data:", error)
        setError("Failed to load dashboard data. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const quickActions = [
    { title: "Playlist Engine", icon: ListMusic, key: "playlist-engine", description: "Create and manage playlists" },
    { title: "Playback History", icon: History, key: "playback-history", description: "View your listening history" },
    { title: "Song Rating Tree", icon: Star, key: "song-rating-tree", description: "Browse songs by rating" },
    { title: "Instant Lookup", icon: Search, key: "instant-lookup", description: "Search songs instantly" },
    { title: "Sorting Engine", icon: ArrowUpDown, key: "sorting-engine", description: "Sort your music collection" },
    { title: "System Snapshot", icon: BarChart3, key: "system-snapshot", description: "View system statistics" },
  ]

  if (loading) {
    return (
      <div className="p-6 space-y-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2">
                <Skeleton className="h-4 w-20" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  return (
    <div className="p-6 space-y-6 pb-32">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to PlayWise</h1>
        <p className="text-muted-foreground">Your intelligent music playlist management platform</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Playlists</CardTitle>
            <ListMusic className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalPlaylists}</div>
            <p className="text-xs text-muted-foreground">Active playlists</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Songs</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalSongs}</div>
            <p className="text-xs text-muted-foreground">In your library</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Playtime</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalPlaytime}</div>
            <p className="text-xs text-muted-foreground">Hours of music</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.averageRating}/5</div>
            <p className="text-xs text-muted-foreground">Song ratings</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Access your favorite PlayWise features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <Button
                key={action.key}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start space-y-2 bg-transparent"
                onClick={() => onNavigate(action.key)}
              >
                <div className="flex items-center space-x-2">
                  <action.icon className="h-5 w-5" />
                  <span className="font-medium">{action.title}</span>
                </div>
                <p className="text-xs text-muted-foreground text-left">{action.description}</p>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Rated Songs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Top Rated Songs</span>
            </CardTitle>
            <CardDescription>Your highest rated tracks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topRatedSongs.map((song, index) => (
                <div
                  key={song.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-medium text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{song.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-current" />
                      <span>{song.rating}</span>
                    </Badge>
                    <span className="text-sm text-muted-foreground">{song.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recently Played */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <History className="h-5 w-5" />
              <span>Recently Played</span>
            </CardTitle>
            <CardDescription>Your latest listening activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentlyPlayed.map((song) => (
                <div
                  key={song.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Music className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{song.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{song.playedAt}</p>
                    {/* <p className="text-xs text-muted-foreground">{song.duration}</p> */}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
