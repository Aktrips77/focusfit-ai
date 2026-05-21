import { useState } from "react"

import InputCard from "../components/InputCard"

function Calories() {

  const [weight, setWeight] = useState(70)

  const [height, setHeight] = useState(170)

  const [age, setAge] = useState(21)

  const [activity, setActivity] = useState(1.2)

  const [consumed, setConsumed] = useState(0)

  const [maintenance, setMaintenance] = useState(0)

  const [target, setTarget] = useState(0)

  const calculateCalories = () => {

    // Mifflin St Jeor Formula

    const bmr =
      10 * weight +
      6.25 * height -
      5 * age +
      5

    const maintenanceCalories =
      Math.round(bmr * activity)

    const deficitTarget =
      maintenanceCalories - 500

    setMaintenance(maintenanceCalories)

    setTarget(deficitTarget)
  }

  const remaining =
    target - consumed

  return (

    <div className="text-white p-8 flex justify-center">

      <div className="bg-zinc-900 p-8 rounded-3xl w-full max-w-lg shadow-xl">

        <h1 className="text-4xl font-bold text-green-400 mb-2">
          Calories Tracker
        </h1>

        <p className="text-zinc-400 mb-8">
          Deficit & Nutrition Tracking
        </p>

        <div className="space-y-5">

          {/* Weight */}
          <InputCard
            label="Weight (kg)"
            min={30}
            max={300}
            value={weight}
            setValue={setWeight}
            placeholder="30 - 300"
          />

          {/* Height */}
          <InputCard
            label="Height (cm)"
            min={100}
            max={250}
            value={height}
            setValue={setHeight}
            placeholder="100 - 250"
          />

          {/* Age */}
          <InputCard
            label="Age"
            min={10}
            max={100}
            value={age}
            setValue={setAge}
            placeholder="10 - 100"
          />

          {/* Activity */}
          <div>

            <label className="block mb-2 text-sm text-zinc-300">
              Activity Level
            </label>

            <select
              value={activity}
              onChange={(e) =>
                setActivity(Number(e.target.value))
              }
              className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700"
            >

              <option value={1.2}>
                Sedentary
              </option>

              <option value={1.375}>
                Lightly Active
              </option>

              <option value={1.55}>
                Moderately Active
              </option>

              <option value={1.725}>
                Very Active
              </option>

            </select>

          </div>

          {/* Consumed Calories */}
          <InputCard
            label="Calories Consumed"
            min={0}
            max={10000}
            value={consumed}
            setValue={setConsumed}
            placeholder="0 - 10000"
          />

          {/* Button */}
          <button
            onClick={calculateCalories}
            className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 p-3 rounded-xl font-semibold text-lg"
          >
            Calculate Calories
          </button>

          {/* Results */}
          <div className="bg-zinc-800 p-6 rounded-2xl mt-6 space-y-4">

            <div>

              <p className="text-zinc-400">
                Maintenance Calories
              </p>

              <h2 className="text-2xl font-bold text-green-400">
                {maintenance} kcal
              </h2>

            </div>

            <div>

              <p className="text-zinc-400">
                Fat Loss Target
              </p>

              <h2 className="text-2xl font-bold text-yellow-400">
                {target} kcal
              </h2>

            </div>

            <div>

              <p className="text-zinc-400">
                Remaining Calories
              </p>

              <h2 className="text-2xl font-bold text-red-400">
                {remaining} kcal
              </h2>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Calories