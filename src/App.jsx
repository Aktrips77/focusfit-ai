import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Sidebar
from "./components/Sidebar"

import ProtectedRoute
from "./components/ProtectedRoute"

import Dashboard
from "./pages/Dashboard"

import Calories
from "./pages/Calories"

import Schedule
from "./pages/Schedule"

import WorkoutAI
from "./pages/WorkoutAI"

import Login
from "./pages/Login"

import Signup
from "./pages/Signup"

function App() {

  return (

    <BrowserRouter>

      <div className="flex bg-black min-h-screen">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="ml-72 w-full">

          <Routes>

            {/* Protected */}

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/calories"
              element={
                <ProtectedRoute>
                  <Calories />
                </ProtectedRoute>
              }
            />

            <Route
              path="/schedule"
              element={
                <ProtectedRoute>
                  <Schedule />
                </ProtectedRoute>
              }
            />

            <Route
              path="/workout-ai"
              element={
                <ProtectedRoute>
                  <WorkoutAI />
                </ProtectedRoute>
              }
            />

            {/* Public */}

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/signup"
              element={<Signup />}
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  )
}

export default App