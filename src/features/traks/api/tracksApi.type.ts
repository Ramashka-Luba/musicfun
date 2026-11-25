import {
  trackAttachmentSchema,
  trackAttributesSchema,
  trackDataSchema,
  trackMetaSchema,
  trackRelationshipsSchema,
  tracksIncludedSchema,
  type tracksResponseSchema,
} from "@/features/traks/model/tracks.schema.ts"
import * as z from "zod"

export type TracksResponse = z.infer<typeof tracksResponseSchema>
export type TrackData = z.infer<typeof trackDataSchema>
export type TrackAttributes = z.infer<typeof trackAttributesSchema>
export type TrackAttachment = z.infer<typeof trackAttachmentSchema>
export type TrackRelationships = z.infer<typeof trackRelationshipsSchema>
export type TrackMeta = z.infer<typeof trackMetaSchema>
export type TracksIncluded = z.infer<typeof tracksIncludedSchema>

// Arguments
export type FetchTracksArgs = {
  pageNumber?: number
  pageSize?: number
  search?: string
  sortBy?: "publishedAt" | "likesCount"
  sortDirection?: "asc" | "desc"
  tagsIds?: string[]
  artistsIds?: string[]
  userId?: string
  includeDrafts?: boolean
  onlyLikedByMe?: boolean
  paginationType?: "offset" | "cursor"
  cursor?: string | null
}

// export type TracksResponse = {
//   data: TrackData[]
//   meta: TrackMeta
//   included: TracksIncluded[]
// }
//
// //Data
// export type TrackData = {
//   id: string
//   type: "tracks"
//   attributes: TrackAttributes
//   relationships: TrackRelationships
// }
//
// export type TrackAttributes = {
//   title: string
//   addedAt: string
//   likesCount: number
//   attachments: TrackAttachment[]
//   images: Images
//   user: User
//   currentUserReaction: CurrentUserReaction
//   isPublished: boolean
//   publishedAt: string | null
//   duration: number
// }
//
// export type TrackAttachment = {
//   id: string
//   addedAt: string
//   updatedAt: string
//   version: number
//   url: string
//   contentType: string
//   originalName: string
//   fileSize: number
// }
//
// export type TrackRelationships = {
//   artists: {
//     data: [{
//       id: string
//       type: string
//     }]
//   }
// }
//
// //Meta
// export type TrackMeta = {
//   page: number
//   pageSize: number
//   totalCount: number | null
//   pagesCount: number | null
//   nextCursor: string | null
// }
//
// //Included
// export type TracksIncluded = {
//   id: string
//   type: string
//   attributes: {
//     name: string
//   }
// }
