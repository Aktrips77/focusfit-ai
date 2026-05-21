import { useState, useEffect }
from "react"

import {
  saveTask,
  fetchTasks,
  updateTask,
  removeTask
} from "../services/taskService"

import { useAuth }
from "../context/AuthContext"
import toast from "react-hot-toast"

function Schedule() {

  const [task, setTask]
    = useState("")

  const [tasks, setTasks]
    = useState([])

  const { user }
    = useAuth()

  // Load Tasks
  useEffect(() => {

    async function loadTasks() {

      if (!user) return

      const data =
        await fetchTasks(user.uid)

      setTasks(data)
    }

    loadTasks()

  }, [user])

  // Add Task
  const addTask = async () => {

    if (task.trim() === "")
      return

    const newTask = {

      userId: user.uid,

      text: task,

      completed: false,

      createdAt:
        new Date().toISOString()
    }

    // Save to Firebase
    await saveTask(newTask)

    // Reload Tasks
    const updatedTasks =
      await fetchTasks(user.uid)

    setTasks(updatedTasks)

    setTask("")
    toast.success("Task Added")
  }

  // Toggle Complete
  const toggleTask = async (id) => {

  const selectedTask =
    tasks.find((t) => t.id === id)

  await updateTask(id, {
    completed:
      !selectedTask.completed
  })

  const updatedTasks =
    await fetchTasks(user.uid)

  setTasks(updatedTasks)
}

  // Delete Task
  const deleteTask = async (id) => {

  await removeTask(id)

  const updatedTasks =
    await fetchTasks(user.uid)

  setTasks(updatedTasks)
}
  // Progress
  const completedTasks =
    tasks.filter(
      (t) => t.completed
    ).length

  const progress =
    tasks.length > 0
      ? Math.round(
          (completedTasks / tasks.length) * 100
        )
      : 0

  return (

    <div className="text-white p-8 flex justify-center">

      <div className="bg-zinc-900 p-8 rounded-3xl w-full max-w-2xl shadow-xl">

        <h1 className="text-4xl font-bold text-green-400 mb-2">

          Schedule Tracker

        </h1>

        <p className="text-zinc-400 mb-8">

          Plan & Execute Your Day

        </p>

        {/* Input */}
        <div className="flex gap-4 mb-6">

          <input
            type="text"
            placeholder="Add a task..."
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
            className="flex-1 p-3 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={addTask}
            className="bg-green-500 hover:bg-green-600 px-5 rounded-xl font-semibold transition-all"
          >

            Add

          </button>

        </div>

        {/* Progress */}
        <div className="mb-6">

          <div className="flex justify-between mb-2 text-sm text-zinc-400">

            <span>
              Daily Progress
            </span>

            <span>
              {progress}%
            </span>

          </div>

          <div className="w-full bg-zinc-700 rounded-full h-4 overflow-hidden">

            <div
              className="bg-green-500 h-4 transition-all duration-500"
              style={{
                width:
                  `${progress}%`
              }}
            />

          </div>

        </div>

        {/* Tasks */}
        <div className="space-y-4">

          {tasks.map((t) => (

            <div
              key={t.id}
              className="bg-zinc-800 p-4 rounded-xl flex justify-between items-center"
            >

              <div className="flex items-center gap-4">

                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() =>
                    toggleTask(t.id)
                  }
                  className="w-5 h-5"
                />

                <p
                  className={
                    t.completed
                      ? "line-through text-zinc-500"
                      : ""
                  }
                >

                  {t.text}

                </p>

              </div>

              <button
                onClick={() =>
                  deleteTask(t.id)
                }
                className="text-red-400 hover:text-red-500 transition-all"
              >

                Delete

              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default Schedule