function ProgressBar({ score }) {

  return (
    <div className="mt-6">

      <div className="flex justify-between mb-2 text-sm text-zinc-400">
        <span>Daily Progress</span>
        <span>{score}%</span>
      </div>

      <div className="w-full bg-zinc-700 rounded-full h-4 overflow-hidden">

        <div
          className="bg-green-500 h-4 transition-all duration-500"
          style={{ width: `${score}%` }}
        />

      </div>

    </div>
  )
}

export default ProgressBar