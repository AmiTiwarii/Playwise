import { ApiClient } from '@/lib/api-client'

export interface DashboardStats {
  totalPlaylists: number
  totalSongs: number
  totalPlaytime: string
  averageRating: number
}

export interface TopRatedSong {
  id: string
  title: string
  artist: string
  duration: string
  rating: number
}

export interface RecentlyPlayed {
  id: string
  title: string
  artist: string
  playedAt: string
}

export const fetchDashboardStats = async (): Promise<DashboardStats> => {
  try {
    const response = await ApiClient.get('/snapshot/dashboard/stats')
    return response.data
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return {
      totalPlaylists: 0,
      totalSongs: 0,
      totalPlaytime: '0:00',
      averageRating: 0
    }
  }
}

export const fetchTopRatedSongs = async (): Promise<TopRatedSong[]> => {
  try {
    const response = await ApiClient.get('/ratings/top?limit=5')
    return response.data?.songs || []
  } catch (error) {
    console.error('Error fetching top rated songs:', error)
    return []
  }
}

export const fetchRecentlyPlayed = async (): Promise<RecentlyPlayed[]> => {
  try {
    const response = await ApiClient.get('/history/recent?limit=5')
    return response.data || []
  } catch (error) {
    console.error('Error fetching recently played:', error)
    return []
  }
}
