import {
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "firebase/firestore"

import { db } from "../firebase"

export async function saveTask(task) {

  try {

    await addDoc(
      collection(db, "tasks"),
      task
    )

  } catch (error) {

    console.log(error)
  }
}

export async function fetchTasks(userId) {

  try {

    const q = query(
      collection(db, "tasks"),
      where("userId", "==", userId)
    )

    const querySnapshot =
      await getDocs(q)

    const tasks =
      querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }))

    return tasks

  } catch (error) {

    console.log(error)

    return []
  }
}