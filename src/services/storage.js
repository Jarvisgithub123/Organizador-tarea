// Local storage service using AsyncStorage
import AsyncStorage from "@react-native-async-storage/async-storage"

const STORAGE_KEYS = {
  TASKS: "tasks_data",
  USER_STATS: "user_stats",
  ACHIEVEMENTS: "achievements_data",
}

// Initialize default user stats
const DEFAULT_USER_STATS = {
  elo: 1000,
  level: 1,
  tasksCompleted: 0,
  tasksFailed: 0,
  streak: 0,
  lastCompletedDate: null,
}

// Load all data from local storage
export const loadAllData = async () => {
  try {
    const [tasksData, statsData, achievementsData] = await Promise.all([
      AsyncStorage.getItem(STORAGE_KEYS.TASKS),
      AsyncStorage.getItem(STORAGE_KEYS.USER_STATS),
      AsyncStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS),
    ])

    return {
      tasks: tasksData ? JSON.parse(tasksData) : [],
      userStats: statsData ? JSON.parse(statsData) : DEFAULT_USER_STATS,
      achievements: achievementsData ? JSON.parse(achievementsData) : [],
    }
  } catch (error) {
    console.error("[v0] Error loading data:", error)
    return {
      tasks: [],
      userStats: DEFAULT_USER_STATS,
      achievements: [],
    }
  }
}

// Save tasks to local storage
export const saveTasks = async (tasks) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
  } catch (error) {
    console.error("[v0] Error saving tasks:", error)
  }
}

// Save user stats to local storage
export const saveUserStats = async (userStats) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(userStats))
  } catch (error) {
    console.error("[v0] Error saving user stats:", error)
  }
}

// Save achievements to local storage
export const saveAchievements = async (achievements) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements))
  } catch (error) {
    console.error("[v0] Error saving achievements:", error)
  }
}

// Clear all data (for reset functionality)
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS))
  } catch (error) {
    console.error("[v0] Error clearing data:", error)
  }
}
