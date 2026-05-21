import {

  collection,

  addDoc,

  getDocs,

  query,

  where

} from "firebase/firestore"

import { db } from "../firebase"

// Save Workout
export async function saveWorkout(
  workout
) {

  try {

    await addDoc(
      collection(db, "workouts"),
      workout
    )

  } catch (error) {

    console.log(error)
  }
}

// Fetch Workouts
export async function fetchWorkouts(
  userId
) {

  try {

    const q = query(

      collection(db, "workouts"),

      where("userId", "==", userId)
    )

    const querySnapshot =
      await getDocs(q)

    const workouts =
      querySnapshot.docs.map((doc) => ({

        id: doc.id,

        ...doc.data()
      }))

    return workouts

  } catch (error) {

    console.log(error)

    return []
  }
}