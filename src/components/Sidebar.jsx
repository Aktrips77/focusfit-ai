import {

  LayoutDashboard,

  Flame,

  CalendarCheck,

  Dumbbell,

  LogIn,

  UserPlus,

  LogOut

} from "lucide-react"

import { NavLink }
from "react-router-dom"

import { signOut }
from "firebase/auth"

import { auth }
from "../firebase"

function Sidebar() {

  const links = [

    {
      name: "Dashboard",
      path: "/",
      icon:
        <LayoutDashboard size={22} />
    },

    {
      name: "Calories",
      path: "/calories",
      icon:
        <Flame size={22} />
    },

    {
      name: "Schedule",
      path: "/schedule",
      icon:
        <CalendarCheck size={22} />
    },

    {
      name: "Workout AI",
      path: "/workout-ai",
      icon:
        <Dumbbell size={22} />
    },

    {
      name: "Login",
      path: "/login",
      icon:
        <LogIn size={22} />
    },

    {
      name: "Signup",
      path: "/signup",
      icon:
        <UserPlus size={22} />
    }
  ]

  const logout = async () => {

    await signOut(auth)
  }

  return (

    <div className="w-72 min-h-screen bg-zinc-950 border-r border-zinc-800 p-6 fixed">

      <h1 className="text-4xl font-bold text-green-400 mb-12">

        FocusFit

      </h1>

      <div className="flex flex-col gap-3">

        {links.map((link) => (

          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>

              `flex items-center gap-4 p-4 rounded-2xl transition-all duration-300

              ${
                isActive
                  ? "bg-green-500 text-black font-semibold"
                  : "hover:bg-zinc-800 text-zinc-300"
              }`
            }
          >

            {link.icon}

            {link.name}

          </NavLink>
        ))}

      </div>

      {/* Logout */}

      <button
        onClick={logout}
        className="mt-8 flex items-center gap-4 p-4 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all w-full"
      >

        <LogOut size={22} />

        Logout

      </button>

    </div>
  )
}

export default Sidebar