import { useState, useEffect }
from "react"

import { generateWorkoutPlan }
from "../services/geminiService"

import { useAuth }
from "../context/AuthContext"

import {

  saveWorkout,

  fetchWorkouts

} from "../services/workoutService"

import toast
from "react-hot-toast"

function WorkoutAI() {

  const { user } = useAuth()

  const [mode, setMode]
    = useState("home")

  const [level, setLevel]
    = useState("beginner")

  const [goal, setGoal]
    = useState("fatloss")

  const [workout, setWorkout]
    = useState("")

  const [loading, setLoading]
    = useState(false)

  const [history, setHistory]
    = useState([])

  // Load Workout History
  useEffect(() => {

    async function loadWorkouts() {

      if (!user) return

      const data =
        await fetchWorkouts(user.uid)

      setHistory(data)
    }

    loadWorkouts()

  }, [user])

  // Generate Workout
  const generateWorkout = async () => {

    if (!user) {

      toast.error("Please login first")

      return
    }

    setLoading(true)

    const result =
      await generateWorkoutPlan(
        mode,
        level,
        goal
      )

    setWorkout(result)

    // Save Workout
    await saveWorkout({

      userId: user.uid,

      mode,

      level,

      goal,

      result,

      createdAt:
        new Date().toISOString()
    })

    // Refresh History
    const updated =
      await fetchWorkouts(user.uid)

    setHistory(updated)

    setLoading(false)
  }

  return (

    <div className="text-white p-8 flex justify-center">

      <div className="bg-zinc-900 p-8 rounded-3xl w-full max-w-3xl shadow-xl">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-green-400 mb-2">

          AI Workout Generator

        </h1>

        <p className="text-zinc-400 mb-8">

          Personalized Fitness Recommendations

        </p>

        {/* Workout Type */}
        <div className="mb-5">

          <label className="block mb-2 text-zinc-300">

            Workout Type

          </label>

          <select
            value={mode}
            onChange={(e) =>
              setMode(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700"
          >

            <option value="home">

              Home Workout

            </option>

            <option value="gym">

              Gym Workout

            </option>

          </select>

        </div>

        {/* Experience Level */}
        <div className="mb-5">

          <label className="block mb-2 text-zinc-300">

            Experience Level

          </label>

          <select
            value={level}
            onChange={(e) =>
              setLevel(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700"
          >

            <option value="beginner">

              Beginner

            </option>

            <option value="intermediate">

              Intermediate

            </option>

          </select>

        </div>

        {/* Goal */}
        <div className="mb-6">

          <label className="block mb-2 text-zinc-300">

            Fitness Goal

          </label>

          <select
            value={goal}
            onChange={(e) =>
              setGoal(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700"
          >

            <option value="fatloss">

              Fat Loss

            </option>

            <option value="muscle">

              Muscle Building

            </option>

          </select>

        </div>

        {/* Generate Button */}
        <button
          onClick={generateWorkout}
          className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 p-3 rounded-xl font-semibold text-lg"
        >

          Generate Workout

        </button>

        {/* AI Result */}
        <div className="bg-zinc-800 p-6 rounded-2xl mt-8">

          <h2 className="text-2xl font-bold text-green-400 mb-4">

            AI Recommendation

          </h2>

          {loading ? (

            <p className="text-zinc-400">

              Generating workout...

            </p>

          ) : (

            <div className="whitespace-pre-wrap leading-8 text-zinc-200">

              {workout}

            </div>

          )}

        </div>

        {/* Workout History */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold text-green-400 mb-4">

            Workout History

          </h2>

          <div className="space-y-4">

            {history.map((item) => (

              <div
                key={item.id}
                className="bg-zinc-800 p-4 rounded-2xl"
              >

                <p className="text-green-400 font-semibold mb-2">

                  {item.goal} • {item.mode}

                </p>

                <div className="whitespace-pre-wrap text-zinc-300 text-sm leading-7">

                  {item.result}

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  )
}

export default WorkoutAI