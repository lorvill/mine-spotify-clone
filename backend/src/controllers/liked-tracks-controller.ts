import { Request, Response } from 'express'
import { likedTracksService } from "../services/liked-tracks-service.js"
import { idParams } from '../schemas/request-data-schema.js'
import { playlistService } from '../services/playlist-service.js'

export const likedTracksController = {
  async addLikedTrack(req: Request, res: Response) {
      const userId = req.userId
      const { id } = idParams.parse(req.params)
      const likedTrack = await likedTracksService.likeTrack(userId as number, id)
      return res.json(likedTrack)
  },

  async getLikedTracks(req: Request, res: Response) {
      const userId = req.userId
      const tracks = await likedTracksService.getLikedTracks(userId)
      return res.json(tracks)
  },

  async removeLikedTrack(req: Request, res: Response) {
    const { id } = idParams.parse(req.params)
    const userId = req.userId
    const removeTrack = await likedTracksService.removeTrack(id, userId!)
    return res.json(removeTrack)
  },
}