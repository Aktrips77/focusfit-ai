import axios from "axios"

export async function generateWorkoutPlan(
  mode,
  level,
  goal
) {

  try {

    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {

        model: "openai/gpt-3.5-turbo",

        messages: [

          {
            role: "system",
            content:
              "You are a professional fitness trainer."
          },

          {
            role: "user",
            content: `
              Create a workout plan.

              Workout Type: ${mode}

              Experience Level: ${level}

              Goal: ${goal}

              Give:
              - exercises
              - sets and reps
              - recovery advice
            `
          }
        ]
      },

      {

        headers: {

          Authorization:
            `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,

          "Content-Type":
            "application/json"
        }
      }
    )

    return response.data
      .choices[0]
      .message.content

  } catch (error) {

    console.error(error)

    return "Failed to generate workout."
  }
}