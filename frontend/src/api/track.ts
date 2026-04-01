import type { Track } from '@/types/track.ts'
import type { Playlist } from '@/types/playlist.ts'

export const apiLikedTracks = {
  async addToLikedTracks(track: Track): Promise<Track> {
    const res = await fetch(`/api/liked-tracks/${track.id}`, {
      method: 'POST',
      credentials: 'include',
    })
    if (!res.ok) throw new Error('Failed to add a track to liked tracks')
    return res.json()
  },

  async getAllTracks() {
    const res = await fetch('/api/liked-tracks')
    if (!res.ok) throw new Error('Failed to get all tracks')
    return res.json()
  },

  // async addToPlaylist(track: Track, playlist: Playlist) {
  //   const res = await fetch(`/api/${playlist.id}/${track.id}`, {
  //     method: 'POST',
  //     credentials: 'include',
  //   })
  //   if (!res.ok) throw new Error('Failed to add a playlist')
  //   return res.json()
  // }

  async removeFromLikedTracks(track: Track): Promise<Track> {
   const res = await fetch(`/api/liked-tracks/${track.id}`, {
     method: 'DELETE',
     credentials: 'include',
   })
    if (!res.ok) throw new Error('Failed to delete track')
    return res.json()
  }
}