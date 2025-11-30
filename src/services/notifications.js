// Notifications service
import * as Notifications from "expo-notifications"

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
})

export const scheduleTaskReminder = async (taskTitle, hours = 1) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Recordatorio de Tarea",
        body: `No olvides: ${taskTitle}`,
        sound: "default",
        badge: 1,
      },
      trigger: {
        seconds: hours * 3600,
      },
    })
  } catch (error) {
    console.error("[v0] Notification error:", error)
  }
}

export const sendAchievementNotification = async (achievementName) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "¡Logro Desbloqueado!",
        body: achievementName,
        sound: "default",
        badge: 1,
      },
      trigger: null,
    })
  } catch (error) {
    console.error("[v0] Achievement notification error:", error)
  }
}
