import * as z from "zod"
import { currentUserReactionSchema, imagesSchema, userSchema } from "@/common/schemas"

export const trackAttachmentSchema = z.object({
  id: z.string(),
  addedAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  version: z.int().nonnegative(),
  url: z.url(),
  contentType: z.string(),
  originalName: z.string(),
  fileSize: z.int().nonnegative(),
})

export const trackAttributesSchema = z.object({
  title: z.string(),
  addedAt: z.iso.datetime(),
  likesCount: z.number(),
  attachments: z.array(trackAttachmentSchema),
  images: imagesSchema,
  user: userSchema,
  currentUserReaction: currentUserReactionSchema,
  isPublished: z.boolean(),
  publishedAt: z.iso.datetime().nullable(),
  duration: z.number(),
})

export const trackRelationshipsSchema = z.object({
  artists: z.object({
    data: z.array(
      z.object({
        id: z.string(),
        type: z.literal("artists"),
      }),
    ),
  }),
})

export const trackMetaSchema = z.object({
  page: z.int().positive(),
  pageSize: z.int().positive(),
  totalCount: z.int().positive().nullable(),
  pagesCount: z.int().positive().nullable(),
  nextCursor: z.string().nullable(),
})

export const tracksIncludedSchema = z.object({
  id: z.string(),
  type: z.string(),
  attributes: z.object({
    name: z.string(),
  }),
})

export const trackDataSchema = z.object({
  id: z.string(),
  type: z.literal("tracks"),
  attributes: trackAttributesSchema,
  relationships: trackRelationshipsSchema,
})

export const tracksResponseSchema = z.object({
  data: z.array(trackDataSchema),
  meta: trackMetaSchema,
  included: z.array(tracksIncludedSchema),
})
