import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore"

import { db } from "../firebase"

// SAVE TASK
export async function saveTask(task) {

  await addDoc(
    collection(db, "tasks"),
    task
  )
}

// FETCH TASKS
export async function fetchTasks(userId) {

  const querySnapshot =
    await getDocs(
      collection(db, "tasks")
    )

  const tasks = []

  querySnapshot.forEach((docItem) => {

    const data = docItem.data()

    if (data.userId === userId) {

      tasks.push({
        id: docItem.id,
        ...data
      })
    }
  })

  return tasks
}

// UPDATE TASK
export async function updateTask(
  id,
  updatedData
) {

  const taskRef =
    doc(db, "tasks", id)

  await updateDoc(
    taskRef,
    updatedData
  )
}

// DELETE TASK
export async function removeTask(id) {

  await deleteDoc(
    doc(db, "tasks", id)
  )
}