import * as z from "zod"
import {
  createPlaylistSchema,
  playlistAttributesSchema,
  playlistDataSchema,
  type playlistMetaSchema,
  playlistsResponseSchema,
} from "@/features/playlists/model/playlists.schemas.ts"

export type PlaylistMeta = z.infer<typeof playlistMetaSchema>
export type PlaylistAttributes = z.infer<typeof playlistAttributesSchema>
export type PlaylistData = z.infer<typeof playlistDataSchema>
export type PlaylistsResponse = z.infer<typeof playlistsResponseSchema>

// Arguments
export type FetchPlaylistsArgs = {
  pageNumber?: number
  pageSize?: number
  search?: string
  sortBy?: "addedAt" | "likesCount"
  sortDirection?: "asc" | "desc"
  tagsIds?: string[]
  userId?: string
  trackId?: string
}

export type CreatePlaylistArgs = z.infer<typeof createPlaylistSchema>

export type UpdatePlaylistArgs = {
  data: {
    type: string
    attributes: {
      title: string
      description: string
      tagIds: string[]
    }
  }
}

// WebSocket Events
export type PlaylistCreatedEvent = {
  type: "tracks.playlist-created"
  payload: {
    data: PlaylistData
  }
}

export type PlaylistUpdatedEvent = {
  type: "tracks.playlist-updated"
  payload: {
    data: PlaylistData
  }
}

// export type PlaylistsResponse = {
//   data: PlaylistData[]
//   meta: PlaylistMeta
// }
//
// export type PlaylistData = {
//   id: string
//   type: "playlist"
//   attributes: PlaylistAttributes
// }
//
// export type PlaylistMeta = {
//   totalCount: number
//   page: number
//   pageSize: number
//   pagesCount: number
// }
//
// export type PlaylistAttributes = {
//   title: string
//   description: string
//   addedAt: string
//   updatedAt: string
//   order: number
//   dislikesCount: number
//   likesCount: number
//   tags: Tag[]
//   images: Images
//   user: User
//   currentUserReaction: CurrentUserReaction
// }
//
// export type CreatePlaylistArgs = {
//   data: {
//     type: string
//     attributes: {
//       title: string
//       description: string
//     }
//   }
// }
//
