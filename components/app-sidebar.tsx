"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Home, ListMusic, History, Star, Search, ArrowUpDown, Shuffle, BarChart3, Music } from "lucide-react"

const navigationItems = [
  {
    title: "Core Features",
    items: [
      { title: "Home Dashboard", icon: Home, key: "home" },
      { title: "Playlist Engine", icon: ListMusic, key: "playlist-engine" },
      { title: "Playback History", icon: History, key: "playback-history" },
    ],
  },
  {
    title: "Advanced Tools",
    items: [
      { title: "Song Rating Tree", icon: Star, key: "song-rating-tree" },
      { title: "Instant Lookup", icon: Search, key: "instant-lookup" },
      { title: "Sorting Engine", icon: ArrowUpDown, key: "sorting-engine" },
    ],
  },
  {
    title: "Utilities",
    items: [
      { title: "Merge Playlists", icon: Shuffle, key: "merge-playlists" },
      { title: "System Snapshot", icon: BarChart3, key: "system-snapshot" },
    ],
  },
]

interface AppSidebarProps {
  activeModule: string
  onNavigate: (module: string) => void
}

export function AppSidebar({ activeModule, onNavigate }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-4">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
            <Music className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold">PlayWise</h2>
            <p className="text-xs text-muted-foreground">Music Platform</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {navigationItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton onClick={() => onNavigate(item.key)} isActive={activeModule === item.key}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
