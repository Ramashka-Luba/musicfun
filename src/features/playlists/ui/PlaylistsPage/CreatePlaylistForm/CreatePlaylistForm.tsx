import { type SubmitHandler, useForm } from "react-hook-form"
import type { CreatePlaylistArgs } from "@/features/playlists/api/playlistApi.type.ts"
import { useCreatePlaylistsMutation } from "@/features/playlists/api/playlistApi.ts"
import s from "./CreatePlaylistForm.module.css"
import { zodResolver } from "@hookform/resolvers/zod"
import { createPlaylistSchema } from "@/features/playlists/model/playlists.schemas.ts"

export const CreatePlaylistForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePlaylistArgs>({
    resolver: zodResolver(createPlaylistSchema),
    defaultValues: {
      data: {
        type: "playlists",
        attributes: {
          title: "",
          description: "",
        },
      },
    },
  })

  console.log(errors)

  const [createPlaylists] = useCreatePlaylistsMutation()

  const onSubmit: SubmitHandler<CreatePlaylistArgs> = (data) => {
    createPlaylists(data)
      .unwrap()
      .then(() => {
        reset()
      })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Create new playlist</h2>
      <div>
        <input {...register("data.attributes.title")} placeholder={"title"} />
        {errors.data?.attributes?.title && <span className={s.error}>{errors.data.attributes.title.message}</span>}
      </div>
      <div>
        <input {...register("data.attributes.description")} placeholder={"description"} />
        {errors.data?.attributes?.description && (
          <span className={s.error}>{errors.data.attributes.description.message}</span>
        )}
      </div>
      <button>create playlist</button>
    </form>
  )
}

// import { type SubmitHandler, useForm } from "react-hook-form"
// import type { CreatePlaylistArgs } from "@/features/playlists/api/playlistApi.type.ts"
// import { useCreatePlaylistsMutation } from "@/features/playlists/api/playlistApi.ts"
//
// export const CreatePlaylistForm = () => {
//   const { register, handleSubmit, reset } = useForm<CreatePlaylistArgs>()
//
//   const [createPlaylists] = useCreatePlaylistsMutation()
//
//   const onSubmit: SubmitHandler<CreatePlaylistArgs> = (data) => {
//     createPlaylists({ data: { ...data.data, type: "playlists" } })
//       .unwrap()
//       .then(() => {
//         reset()
//       })
//   }
//
//   return (
//     <form onSubmit={handleSubmit(onSubmit)}>
//       <h2>Create new playlist</h2>
//       <div>
//         <input {...register("data.attributes.title")} placeholder={"title"} />
//       </div>
//
//       <div>
//         <input {...register("data.attributes.description")} placeholder={"description"} />
//       </div>
//       <button>create playlist</button>
//     </form>
//   )
// }
