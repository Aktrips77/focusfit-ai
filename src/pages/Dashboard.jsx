import {

  PieChart,

  Pie,

  Cell,

  Tooltip,

  ResponsiveContainer

} from "recharts"

import {

  ClipboardList,

  CheckCircle,

  Dumbbell,

  Lightbulb

} from "lucide-react"

import { useEffect, useState }
from "react"

import { fetchTasks }
from "../services/taskService"

import { fetchWorkouts }
from "../services/workoutService"

import { useAuth }
from "../context/AuthContext"

function Dashboard() {

  const { user } = useAuth()

  const [tasks, setTasks]
    = useState([])

  const [workouts, setWorkouts]
    = useState([])

  useEffect(() => {

    async function loadData() {

      if (!user) return

      const taskData =
        await fetchTasks(user.uid)

      const workoutData =
        await fetchWorkouts(user.uid)

      setTasks(taskData)

      setWorkouts(workoutData)
    }

    loadData()

  }, [user])

  const completedTasks =
    tasks.filter((t) => t.completed).length

  const pendingTasks =
    tasks.length - completedTasks

  const chartData = [

    {
      name: "Completed",
      value: completedTasks
    },

    {
      name: "Pending",
      value: pendingTasks
    }
  ]

  return (

    <div className="min-h-screen bg-black text-white p-8">

      {/* Heading */}
      <h1 className="text-5xl font-bold text-green-400 mb-3">

        Dashboard

      </h1>

      <p className="text-zinc-400 mb-10 text-lg">

        Track your productivity & fitness journey

      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* Total Tasks */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex justify-between items-center shadow-lg">

          <div>

            <p className="text-zinc-400 mb-3">

              Total Tasks

            </p>

            <h2 className="text-5xl font-bold text-green-400">

              {tasks.length}

            </h2>

          </div>

          <div className="bg-green-500/10 p-4 rounded-2xl">

            <ClipboardList
              size={40}
              className="text-green-400"
            />

          </div>

        </div>

        {/* Completed */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex justify-between items-center shadow-lg">

          <div>

            <p className="text-zinc-400 mb-3">

              Completed Tasks

            </p>

            <h2 className="text-5xl font-bold text-green-400">

              {completedTasks}

            </h2>

          </div>

          <div className="bg-green-500/10 p-4 rounded-2xl">

            <CheckCircle
              size={40}
              className="text-green-400"
            />

          </div>

        </div>

        {/* Workouts */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex justify-between items-center shadow-lg">

          <div>

            <p className="text-zinc-400 mb-3">

              AI Workouts Generated

            </p>

            <h2 className="text-5xl font-bold text-green-400">

              {workouts.length}

            </h2>

          </div>

          <div className="bg-purple-500/10 p-4 rounded-2xl">

            <Dumbbell
              size={40}
              className="text-purple-400"
            />

          </div>

        </div>

      </div>

      {/* Analytics Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-lg">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">

          <div className="bg-green-500/10 p-4 rounded-2xl">

            <ClipboardList
              size={36}
              className="text-green-400"
            />

          </div>

          <div>

            <h2 className="text-4xl font-bold text-green-400">

              Productivity Analytics

            </h2>

            <p className="text-zinc-400 mt-1">

              Overview of your task progress

            </p>

          </div>

        </div>

        {/* Chart */}
        <div className="h-[500px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                outerRadius={180}
                innerRadius={100}
                paddingAngle={3}
                label
              >

                <Cell fill="#22c55e" />

                <Cell fill="#ef4444" />

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* Footer Insight */}
        <div className="bg-zinc-800 rounded-2xl p-6 mt-6 flex items-start gap-4">

          <div className="bg-green-500/10 p-3 rounded-xl">

            <Lightbulb
              className="text-green-400"
            />

          </div>

          <div>

            <h3 className="text-green-400 font-semibold text-xl mb-1">

              Stay consistent!

            </h3>

            <p className="text-zinc-400">

              Complete your pending tasks to boost your productivity.

            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard