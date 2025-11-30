// Achievement system logic
export const ACHIEVEMENTS = [
  {
    id: "first_task",
    name: "Primer Paso",
    description: "Completa tu primera tarea",
    icon: "🎯",
    condition: (stats) => stats.tasksCompleted >= 1,
  },
  {
    id: "task_master",
    name: "Maestro de Tareas",
    description: "Completa 50 tareas",
    icon: "🏆",
    condition: (stats) => stats.tasksCompleted >= 50,
  },
  {
    id: "elo_1500",
    name: "Ascenso Rápido",
    description: "Alcanza 1500 ELO",
    icon: "📈",
    condition: (stats) => stats.elo >= 1500,
  },
  {
    id: "level_10",
    name: "Nivel 10",
    description: "Alcanza nivel 10",
    icon: "⭐",
    condition: (stats) => stats.level >= 10,
  },
  {
    id: "streak_7",
    name: "Semana de Fuego",
    description: "Mantén una racha de 7 días",
    icon: "🔥",
    condition: (stats) => stats.streak >= 7,
  },
  {
    id: "streak_30",
    name: "Leyenda",
    description: "Mantén una racha de 30 días",
    icon: "👑",
    condition: (stats) => stats.streak >= 30,
  },
  {
    id: "perfect_day",
    name: "Día Perfecto",
    description: "Completa 10 tareas en un día",
    icon: "✨",
    condition: (stats, tasks) => {
      const today = new Date().toDateString()
      const todayTasks = tasks.filter((t) => new Date(t.createdAt).toDateString() === today && t.completed)
      return todayTasks.length >= 10
    },
  },
  {
    id: "no_failures",
    name: "Impecable",
    description: "Completa 20 tareas sin fallar ninguna",
    icon: "💎",
    condition: (stats) => stats.tasksCompleted >= 20 && stats.tasksFailed === 0,
  },
]

export const checkAchievements = (userStats, tasks, currentAchievements) => {
  const newAchievements = [...currentAchievements]

  ACHIEVEMENTS.forEach((achievement) => {
    const isUnlocked = newAchievements.some((a) => a.id === achievement.id)

    if (!isUnlocked && achievement.condition(userStats, tasks)) {
      newAchievements.push({
        ...achievement,
        unlockedAt: new Date().toISOString(),
      })
    }
  })

  return newAchievements
}
