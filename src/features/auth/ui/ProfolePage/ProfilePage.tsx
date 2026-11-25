import { useGetMeQuery } from "@/features/auth/api/authApi.ts"
import { useFetchPlaylistsQuery } from "@/features/playlists/api/playlistApi.ts"
import { PlaylistList } from "@/features/playlists/ui/PlaylistsPage/PlaylistList/PlaylistList.tsx"
import { CreatePlaylistForm } from "@/features/playlists/ui/PlaylistsPage/CreatePlaylistForm/CreatePlaylistForm.tsx"
import s from "./ProfilePage.module.css"
import { Navigate } from "react-router"
import { PATH } from "@/common/routing"

export const ProfilePage = () => {
  const { data: meResponse, isLoading: isMeLoading } = useGetMeQuery()

  const { data: playlistsResponse, isLoading } = useFetchPlaylistsQuery(
    { userId: meResponse?.userId },
    { skip: !meResponse?.userId }, // скипаем запрос на все плейлисты, остается только, если meResponse?.userId
  )

  if (!meResponse && !isMeLoading) return <Navigate to={PATH.PLAYLISTS} />

  if (isLoading || isMeLoading) return <div>Skeleton loader...</div>

  return (
    <>
      <h1>{meResponse?.login} page</h1>
      <div className={s.container}>
        <CreatePlaylistForm />
        <PlaylistList playlists={playlistsResponse?.data || []} isPlaylistsLoading={isLoading || isMeLoading} />
      </div>
    </>
  )
}
