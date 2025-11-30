import { db } from "./firebase"
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore"
import { auth } from "./firebase"

const getUserId = () => {
  return auth.currentUser?.uid || "local-user-001"
}

// Valores por defecto para userStats
const DEFAULT_USER_STATS = {
  elo: 1000,
  level: 1,
  tasksCompleted: 0,
  tasksFailed: 0,
  streak: 0,
  lastCompletedDate: null,
}

// TAREAS
export const saveTasksToFirebase = async (tasks) => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)

    await setDoc(
      userRef,
      {
        tasks: tasks,
        lastUpdated: serverTimestamp(),
      },
      { merge: true },
    )

    console.log("[v0] Tasks saved to Firestore")
    return true
  } catch (error) {
    console.error("[v0] Error saving tasks:", error)
    return false
  }
}

export const loadTasks = async () => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)
    const docSnap = await getDoc(userRef)

    if (docSnap.exists() && docSnap.data().tasks) {
      console.log("[v0] Tasks loaded from Firestore")
      return docSnap.data().tasks
    }
    return []
  } catch (error) {
    console.error("[v0] Error loading tasks:", error)
    return []
  }
}

// ESTADÍSTICAS DE USUARIO
export const saveUserStatsToFirebase = async (userStats) => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)

    await setDoc(
      userRef,
      {
        userStats: userStats,
        lastUpdated: serverTimestamp(),
      },
      { merge: true },
    )

    console.log("[v0] User stats saved to Firestore")
    return true
  } catch (error) {
    console.error("[v0] Error saving user stats:", error)
    return false
  }
}

export const loadUserStats = async () => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)
    const docSnap = await getDoc(userRef)

    if (docSnap.exists() && docSnap.data().userStats) {
      console.log("[v0] User stats loaded from Firestore")
      return docSnap.data().userStats
    }
    return DEFAULT_USER_STATS
  } catch (error) {
    console.error("[v0] Error loading user stats:", error)
    return DEFAULT_USER_STATS
  }
}

// LOGROS
export const saveAchievementsToFirebase = async (achievements) => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)

    await setDoc(
      userRef,
      {
        achievements: achievements,
        lastUpdated: serverTimestamp(),
      },
      { merge: true },
    )

    console.log("[v0] Achievements saved to Firestore")
    return true
  } catch (error) {
    console.error("[v0] Error saving achievements:", error)
    return false
  }
}

export const loadAchievements = async () => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)
    const docSnap = await getDoc(userRef)

    if (docSnap.exists() && docSnap.data().achievements) {
      console.log("[v0] Achievements loaded from Firestore")
      return docSnap.data().achievements
    }
    return []
  } catch (error) {
    console.error("[v0] Error loading achievements:", error)
    return []
  }
}

// CARGAR TODOS LOS DATOS
export const loadUserData = async () => {
  try {
    const userId = getUserId()
    const userRef = doc(db, "users", userId)
    const docSnap = await getDoc(userRef)

    if (docSnap.exists()) {
      const data = docSnap.data()
      console.log("[v0] All data loaded from Firestore")
      return {
        tasks: data.tasks || [],
        userStats: data.userStats || DEFAULT_USER_STATS,
        achievements: data.achievements || [],
      }
    }
    return { tasks: [], userStats: DEFAULT_USER_STATS, achievements: [] }
  } catch (error) {
    console.error("[v0] Error loading all data:", error)
    return { tasks: [], userStats: DEFAULT_USER_STATS, achievements: [] }
  }
}
