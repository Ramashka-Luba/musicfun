import { NavLink } from "react-router"
import s from "./Header.module.css"
import { PATH } from "@/common/routing"
import { useGetMeQuery, useLogoutMutation } from "@/features/auth/api/authApi.ts"
import { Login } from "@/features/auth/ui/Login/Login.tsx"

const navItems = [
  { to: PATH.MAIN, label: "Main" },
  { to: PATH.PLAYLISTS, label: "Playlists" },
  { to: PATH.TRACK, label: "Track" },
  { to: PATH.PROFILE, label: "Profile" },
]

export const Header = () => {
  const { data } = useGetMeQuery()
  const [logout] = useLogoutMutation()

  const logoutHandler = () => logout()

  return (
    <header className={s.container}>
      <nav>
        <ul className={s.list}>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink className={({ isActive }) => `link ${isActive ? s.activeLink : ""}`} to={item.to}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {data && (
        <div className={s.loginContainer}>
          <p>{data.login}</p>
          <button onClick={logoutHandler}>logout</button>
        </div>
      )}
      {!data && <Login />}
    </header>
  )
}
