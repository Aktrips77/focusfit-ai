import { Link } from "react-router-dom"

function Navbar() {

  return (

    <nav className="bg-zinc-900 text-white px-6 py-4 shadow-lg">

      <div className="flex flex-wrap justify-center gap-8 text-lg font-medium">

        <Link
          to="/"
          className="hover:text-green-400 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/calories"
          className="hover:text-green-400 transition"
        >
          Calories
        </Link>

        <Link
          to="/schedule"
          className="hover:text-green-400 transition"
        >
          Schedule
        </Link>

        <Link
          to="/workout-ai"
          className="hover:text-green-400 transition"
        >
          Workout AI
        </Link>

        <Link
          to="/login"
          className="hover:text-green-400 transition"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="hover:text-green-400 transition"
        >
          Signup
        </Link>

      </div>

    </nav>
  )
}

export default Navbar