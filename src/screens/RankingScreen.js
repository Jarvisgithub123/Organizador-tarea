"use client"

import { View, Text, StyleSheet, FlatList, ScrollView } from "react-native"
import { COLORS } from "../constantes/colors"

export default function RankingScreen({ userStats }) {
  const ranks = [
    { name: "Bronce", minElo: 0, icon: "🥉", color: "#CD7F32" },
    { name: "Plata", minElo: 1200, icon: "🥈", color: "#C0C0C0" },
    { name: "Oro", minElo: 1500, icon: "🥇", color: "#FFD700" },
    { name: "Platino", minElo: 1800, icon: "💎", color: "#E5E4E2" },
    { name: "Diamante", minElo: 2100, icon: "💠", color: "#B9F2FF" },
    { name: "Maestro", minElo: 2500, icon: "🧙", color: "#9370DB" },
    { name: "Leyenda", minElo: 3000, icon: "👑", color: "#FFD700" },
  ]

  const currentRank = ranks.reduce((prev, current) => {
    return userStats.elo >= current.minElo ? current : prev
  })

  const nextRank = ranks.find((r) => r.minElo > userStats.elo)
  const progressToNext = nextRank
    ? ((userStats.elo - currentRank.minElo) / (nextRank.minElo - currentRank.minElo)) * 100
    : 100

  const renderRankCard = ({ item }) => {
    const isCurrentRank = item.name === currentRank.name
    return (
      <View style={[styles.rankCard, isCurrentRank && styles.rankCardActive]}>
        <Text style={styles.rankIcon}>{item.icon}</Text>
        <View style={styles.rankInfo}>
          <Text style={styles.rankName}>{item.name}</Text>
          <Text style={styles.rankElo}>{item.minElo} ELO</Text>
        </View>
        {isCurrentRank && <Text style={styles.currentBadge}>ACTUAL</Text>}
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Current Rank Section */}
      <View style={styles.currentRankSection}>
        <Text style={styles.sectionTitle}>Rango Actual</Text>
        <View style={styles.currentRankCard}>
          <Text style={styles.currentRankIcon}>{currentRank.icon}</Text>
          <View style={styles.currentRankInfo}>
            <Text style={styles.currentRankName}>{currentRank.name}</Text>
            <Text style={styles.currentRankElo}>{userStats.elo} ELO</Text>
          </View>
        </View>

        {/* Progress Bar */}
        {nextRank && (
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Progreso al siguiente rango</Text>
              <Text style={styles.progressPercent}>{Math.round(progressToNext)}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progressToNext}%` }]} />
            </View>
            <View style={styles.progressFooter}>
              <Text style={styles.progressText}>{currentRank.minElo} ELO</Text>
              <Text style={styles.progressText}>{nextRank.minElo} ELO</Text>
            </View>
          </View>
        )}
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statBoxIcon}>📊</Text>
          <Text style={styles.statBoxLabel}>Nivel</Text>
          <Text style={styles.statBoxValue}>{userStats.level}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxIcon}>✓</Text>
          <Text style={styles.statBoxLabel}>Completadas</Text>
          <Text style={styles.statBoxValue}>{userStats.tasksCompleted}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxIcon}>✕</Text>
          <Text style={styles.statBoxLabel}>Falladas</Text>
          <Text style={styles.statBoxValue}>{userStats.tasksFailed}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxIcon}>🔥</Text>
          <Text style={styles.statBoxLabel}>Racha</Text>
          <Text style={styles.statBoxValue}>{userStats.streak}</Text>
        </View>
      </View>

      {/* Ranks List */}
      <Text style={styles.sectionTitle}>Todos los Rangos</Text>
      <FlatList
        data={ranks}
        renderItem={renderRankCard}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.ranksList}
        scrollEnabled={true}
        nestedScrollEnabled={true}
      />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 20,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    marginTop: 15,
  },
  currentRankSection: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 20,
    borderTopWidth: 3,
    borderTopColor: COLORS.primary,
  },
  currentRankCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  currentRankIcon: {
    fontSize: 50,
    marginRight: 15,
  },
  currentRankInfo: {
    flex: 1,
  },
  currentRankName: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  currentRankElo: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "bold",
  },
  progressSection: {
    marginTop: 15,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  progressPercent: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.background,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
  },
  progressFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  progressText: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginVertical: 15,
  },
  statBox: {
    width: "48%",
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  statBoxIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statBoxLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  statBoxValue: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: "bold",
  },
  ranksList: {
    paddingBottom: 20,
  },
  rankCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.cardBg,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.textSecondary,
  },
  rankCardActive: {
    backgroundColor: COLORS.primary,
    borderLeftColor: COLORS.primary,
  },
  rankIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  rankInfo: {
    flex: 1,
  },
  rankName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "bold",
  },
  rankElo: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  currentBadge: {
    backgroundColor: COLORS.success,
    color: COLORS.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 10,
    fontWeight: "bold",
  },
})
