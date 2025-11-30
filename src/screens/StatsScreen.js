"use client"

import { View, Text, StyleSheet, ScrollView } from "react-native"
import { COLORS } from "../constantes/colors"

export default function StatsScreen({ tasks, userStats }) {
  const completionRate =
    userStats.tasksCompleted + userStats.tasksFailed > 0
      ? Math.round((userStats.tasksCompleted / (userStats.tasksCompleted + userStats.tasksFailed)) * 100)
      : 0

  const tasksByPriority = {
    low: tasks.filter((t) => t.priority === "low" && t.completed).length,
    medium: tasks.filter((t) => t.priority === "medium" && t.completed).length,
    high: tasks.filter((t) => t.priority === "high" && t.completed).length,
  }

  const renderStatCard = (title, value, icon, color = COLORS.primary) => (
    <View style={[styles.statCard, { borderTopColor: color }]}>
      <Text style={styles.statCardIcon}>{icon}</Text>
      <Text style={styles.statCardTitle}>{title}</Text>
      <Text style={[styles.statCardValue, { color }]}>{value}</Text>
    </View>
  )

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Overview Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resumen General</Text>
        <View style={styles.statsRow}>
          {renderStatCard("Total Completadas", userStats.tasksCompleted, "✓", COLORS.success)}
          {renderStatCard("Total Falladas", userStats.tasksFailed, "✕", COLORS.warning)}
        </View>
      </View>

      {/* Performance Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rendimiento</Text>
        <View style={styles.performanceCard}>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Tasa de Completitud</Text>
            <View style={styles.performanceBar}>
              <View style={[styles.performanceFill, { width: `${completionRate}%` }]} />
            </View>
            <Text style={styles.performanceValue}>{completionRate}%</Text>
          </View>

          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Racha Actual</Text>
            <Text style={styles.performanceValueLarge}>{userStats.streak}</Text>
            <Text style={styles.performanceSubtext}>días consecutivos</Text>
          </View>
        </View>
      </View>

      {/* Priority Distribution */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tareas por Prioridad</Text>
        <View style={styles.priorityStats}>
          <View style={styles.priorityItem}>
            <Text style={styles.priorityIcon}>🟢</Text>
            <Text style={styles.priorityLabel}>Baja</Text>
            <Text style={styles.priorityValue}>{tasksByPriority.low}</Text>
          </View>
          <View style={styles.priorityItem}>
            <Text style={styles.priorityIcon}>🟡</Text>
            <Text style={styles.priorityLabel}>Media</Text>
            <Text style={styles.priorityValue}>{tasksByPriority.medium}</Text>
          </View>
          <View style={styles.priorityItem}>
            <Text style={styles.priorityIcon}>🔴</Text>
            <Text style={styles.priorityLabel}>Alta</Text>
            <Text style={styles.priorityValue}>{tasksByPriority.high}</Text>
          </View>
        </View>
      </View>

      {/* ELO Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sistema ELO</Text>
        <View style={styles.eloCard}>
          <View style={styles.eloItem}>
            <Text style={styles.eloLabel}>ELO Actual</Text>
            <Text style={styles.eloValue}>{userStats.elo}</Text>
          </View>
          <View style={styles.eloDivider} />
          <View style={styles.eloItem}>
            <Text style={styles.eloLabel}>Nivel</Text>
            <Text style={styles.eloValue}>{userStats.level}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 15,
    paddingBottom: 30,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 15,
    borderTopWidth: 3,
    alignItems: "center",
  },
  statCardIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statCardTitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: "bold",
  },
  performanceCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 15,
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  performanceItem: {
    marginBottom: 20,
  },
  performanceLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  performanceBar: {
    height: 8,
    backgroundColor: COLORS.background,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  performanceFill: {
    height: "100%",
    backgroundColor: COLORS.success,
  },
  performanceValue: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "bold",
  },
  performanceValueLarge: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 4,
  },
  performanceSubtext: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  priorityStats: {
    flexDirection: "row",
    gap: 10,
  },
  priorityItem: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  priorityIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  priorityLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  priorityValue: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: "bold",
  },
  eloCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 20,
    flexDirection: "row",
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  eloItem: {
    flex: 1,
    alignItems: "center",
  },
  eloLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  eloValue: {
    color: COLORS.primary,
    fontSize: 28,
    fontWeight: "bold",
  },
  eloDivider: {
    width: 1,
    backgroundColor: COLORS.textSecondary,
    opacity: 0.2,
  },
})
