"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import { HomeDashboard } from "@/components/modules/home-dashboard"
import { PlaylistEngine } from "@/components/modules/playlist-engine"
import { PlaybackHistory } from "@/components/modules/playback-history"
import { SongRatingTree } from "@/components/modules/song-rating-tree"
import { InstantLookup } from "@/components/modules/instant-lookup"
import { SortingEngine } from "@/components/modules/sorting-engine"
import { MiniPlayer } from "@/components/modules/mini-player"
import { MergePlaylists } from "@/components/modules/merge-playlists"
import { SystemSnapshot } from "@/components/modules/system-snapshot"
import { BubbleBackground } from "@/components/bubble-background"
import { useState } from "react"

export default function PlayWisePlatform() {
  const [activeModule, setActiveModule] = useState("home")

  const renderActiveModule = () => {
    switch (activeModule) {
      case "home":
        return <HomeDashboard onNavigate={setActiveModule} />
      case "playlist-engine":
        return <PlaylistEngine />
      case "playback-history":
        return <PlaybackHistory />
      case "song-rating-tree":
        return <SongRatingTree />
      case "instant-lookup":
        return <InstantLookup />
      case "sorting-engine":
        return <SortingEngine />
      case "merge-playlists":
        return <MergePlaylists />
      case "system-snapshot":
        return <SystemSnapshot />
      default:
        return <HomeDashboard onNavigate={setActiveModule} />
    }
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <BubbleBackground />
      <SidebarProvider>
        <AppSidebar activeModule={activeModule} onNavigate={setActiveModule} />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 relative z-10">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                PlayWise
              </h1>
              <span className="text-sm text-muted-foreground">Music Playlist Management</span>
            </div>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 overflow-auto pb-32 relative">{renderActiveModule()}</main>
          <MiniPlayer />
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>
  )
}
