"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Animated, Alert } from "react-native"
import TasksScreen from "./src/screens/TasksScreen"
import RankingScreen from "./src/screens/RankingScreen"
import StatsScreen from "./src/screens/StatsScreen"
import AchievementsScreen from "./src/screens/AchievementsScreen"
import { COLORS } from "./src/constantes/colors"
import {
  loadUserData,
  saveTasksToFirebase,
  saveUserStatsToFirebase,
  saveAchievementsToFirebase,
} from "./src/services/firebaseStorage"
import { checkAchievements } from "./src/services/achievements"
import { authenticateAnonymously } from "./src/services/auth"

export default function App() {
  const [currentTab, setCurrentTab] = useState("tasks")
  const [tasks, setTasks] = useState([])
  const [userStats, setUserStats] = useState({
    elo: 1000,
    level: 1,
    tasksCompleted: 0,
    tasksFailed: 0,
    streak: 0,
    lastCompletedDate: null,
  })
  const [achievements, setAchievements] = useState([])
  const [celebrationAnim] = useState(new Animated.Value(0))
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await authenticateAnonymously()

        const data = await loadUserData()
        setTasks(data.tasks)
        setUserStats(
          data.userStats || {
            elo: 1000,
            level: 1,
            tasksCompleted: 0,
            tasksFailed: 0,
            streak: 0,
            lastCompletedDate: null,
          },
        )
        setAchievements(data.achievements)
      } catch (error) {
        console.log("[v0] Error initializing app:", error)
      } finally {
        setIsLoading(false)
      }
    }
    initializeApp()
  }, [])

  useEffect(() => {
    if (!isLoading) {
      saveTasksToFirebase(tasks)
    }
  }, [tasks, isLoading])

  useEffect(() => {
    if (!isLoading) {
      saveUserStatsToFirebase(userStats)
    }
  }, [userStats, isLoading])

  useEffect(() => {
    if (!isLoading) {
      saveAchievementsToFirebase(achievements)
    }
  }, [achievements, isLoading])

  useEffect(() => {
    const newAchievements = checkAchievements(userStats, tasks, achievements)
    if (newAchievements.length > achievements.length) {
      setAchievements(newAchievements)
      triggerCelebration()
    }
  }, [userStats, tasks])

  const triggerCelebration = () => {
    Animated.sequence([
      Animated.timing(celebrationAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(celebrationAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start()
  }

  const addTask = (task) => {
    const newTask = {
      id: Date.now().toString(),
      title: task.title,
      description: task.description,
      priority: task.priority || "medium",
      completed: false,
      failed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, newTask])
  }

  const completeTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId)
    if (!task || task.completed) return

    const eloGain = { low: 10, medium: 20, high: 35 }[task.priority]
    const today = new Date().toDateString()
    const lastDate = userStats.lastCompletedDate
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    const isConsecutive = lastDate && new Date(lastDate).toDateString() === yesterday
    const newStreak = isConsecutive ? userStats.streak + 1 : 1

    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, completed: true } : t)))

    const newElo = userStats.elo + eloGain
    const newLevel = Math.floor(newElo / 200) + 1

    setUserStats({
      ...userStats,
      elo: newElo,
      level: newLevel,
      tasksCompleted: userStats.tasksCompleted + 1,
      streak: newStreak,
      lastCompletedDate: today,
    })

    triggerCelebration()
  }

  const failTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId)
    if (!task || task.failed || task.completed) return

    const eloLoss = { low: 5, medium: 15, high: 25 }[task.priority]

    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, failed: true } : t)))

    const newElo = Math.max(0, userStats.elo - eloLoss)
    const newLevel = Math.floor(newElo / 200) + 1

    setUserStats({
      ...userStats,
      elo: newElo,
      level: newLevel,
      tasksFailed: userStats.tasksFailed + 1,
      streak: 0,
    })
  }

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((t) => t.id !== taskId))
  }

  const handleShareAchievement = async (achievement) => {
    try {
      const message = `¡Acabo de desbloquear el logro "${achievement.name}" en mi app de tareas! 🎉\n\nNivel: ${userStats.level}\nELO: ${userStats.elo}\nRacha: ${userStats.streak} días\n\n¿Te unes al desafío?`
      Alert.alert("Logro Desbloqueado", message)
    } catch (error) {
      Alert.alert("Error", "No se pudo compartir el logro")
    }
  }

  const renderScreen = () => {
    switch (currentTab) {
      case "tasks":
        return (
          <TasksScreen
            tasks={tasks}
            addTask={addTask}
            completeTask={completeTask}
            failTask={failTask}
            deleteTask={deleteTask}
          />
        )
      case "ranking":
        return <RankingScreen userStats={userStats} />
      case "stats":
        return <StatsScreen tasks={tasks} userStats={userStats} />
      case "achievements":
        return <AchievementsScreen achievements={achievements} onShare={handleShareAchievement} />
      default:
        return null
    }
  }

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: COLORS.primary, fontSize: 18 }}>Cargando...</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {currentTab === "tasks"
            ? "Tareas"
            : currentTab === "ranking"
              ? "Ranking"
              : currentTab === "stats"
                ? "Rendimiento"
                : "Logros"}
        </Text>
      </View>

      {/* Contenido */}
      <View style={styles.content}>{renderScreen()}</View>

      {/* Navegación inferior */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, currentTab === "tasks" && styles.tabButtonActive]}
          onPress={() => setCurrentTab("tasks")}
        >
          <Text style={[styles.tabIcon, currentTab === "tasks" && styles.tabIconActive]}>📋</Text>
          <Text style={[styles.tabLabel, currentTab === "tasks" && styles.tabLabelActive]}>Tareas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, currentTab === "ranking" && styles.tabButtonActive]}
          onPress={() => setCurrentTab("ranking")}
        >
          <Text style={[styles.tabIcon, currentTab === "ranking" && styles.tabIconActive]}>🏆</Text>
          <Text style={[styles.tabLabel, currentTab === "ranking" && styles.tabLabelActive]}>Ranking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, currentTab === "stats" && styles.tabButtonActive]}
          onPress={() => setCurrentTab("stats")}
        >
          <Text style={[styles.tabIcon, currentTab === "stats" && styles.tabIconActive]}>📊</Text>
          <Text style={[styles.tabLabel, currentTab === "stats" && styles.tabLabelActive]}>Stats</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, currentTab === "achievements" && styles.tabButtonActive]}
          onPress={() => setCurrentTab("achievements")}
        >
          <Text style={[styles.tabIcon, currentTab === "achievements" && styles.tabIconActive]}>⭐</Text>
          <Text style={[styles.tabLabel, currentTab === "achievements" && styles.tabLabelActive]}>Logros</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    color: COLORS.secondary,
    fontSize: 24,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: COLORS.dark,
    borderTopWidth: 2,
    borderTopColor: COLORS.primary,
    paddingBottom: 10,
    paddingTop: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  tabButtonActive: {
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  tabIconActive: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: "600",
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: "bold",
  },
})
