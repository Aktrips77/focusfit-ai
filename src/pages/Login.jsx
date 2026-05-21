import { useState } from "react"

import {
  signInWithEmailAndPassword
} from "firebase/auth"

import {
  useNavigate
} from "react-router-dom"

import toast
from "react-hot-toast"

import { auth }
from "../firebase"

function Login() {

  const navigate = useNavigate()

  const [email, setEmail]
    = useState("")

  const [password, setPassword]
    = useState("")

  const login = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      )

      toast.success(
        "Login Successful"
      )

      navigate("/")

    } catch (error) {

      toast.error(
        error.message
      )
    }
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">

      <div className="bg-zinc-900 p-8 rounded-3xl w-full max-w-md shadow-xl border border-zinc-800">

        <h1 className="text-4xl font-bold text-green-400 mb-2">

          Welcome Back

        </h1>

        <p className="text-zinc-400 mb-8">

          Login to continue your journey

        </p>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={login}
            className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 p-4 rounded-2xl font-semibold text-lg"
          >

            Login

          </button>

        </div>

      </div>

    </div>
  )
}

export default Login