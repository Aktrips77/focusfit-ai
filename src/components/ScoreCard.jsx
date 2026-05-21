function ScoreCard({ score }) {

  let status = ""
  let color = ""
  let feedback = ""

  if (score >= 80) {
    status = "Elite Discipline"
    color = "text-green-400"
    feedback = "You're maintaining strong consistency."
  }

  else if (score >= 50) {
    status = "Average Consistency"
    color = "text-yellow-400"
    feedback = "You're doing okay, but there’s room to improve."
  }

  else {
    status = "Needs Improvement"
    color = "text-red-400"
    feedback = "Your habits are hurting your progress."
  }

  return (
    <div className="bg-zinc-800 p-6 rounded-2xl text-center mt-4">

      <p className="text-zinc-400 mb-2">
        Consistency Score
      </p>

      <h2 className={`text-5xl font-bold ${color}`}>
        {score}/100
      </h2>

      <p className={`mt-4 text-xl font-semibold ${color}`}>
        {status}
      </p>

      <p className="text-zinc-400 mt-2">
        {feedback}
      </p>

    </div>
  )
}

export default ScoreCard