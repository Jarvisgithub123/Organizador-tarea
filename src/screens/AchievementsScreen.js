import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert, Share } from "react-native"
import { COLORS } from "../constantes/colors"

export default function AchievementsScreen({ achievements, onShare }) {
  const handleShare = async (item) => {
    try {
      const message = `¡Acabo de desbloquear el logro "${item.name}" en mi app de tareas! 🎉\n\n${item.description}\n\n¿Te unes al desafío?`

      await Share.share({
        message: message,
        title: "Compartir Logro",
      })
    } catch (error) {
      Alert.alert("Error", "No se pudo compartir el logro")
    }
  }

  const renderAchievementCard = ({ item }) => (
    <View style={styles.achievementCard}>
      <Text style={styles.achievementIcon}>{item.icon}</Text>
      <View style={styles.achievementInfo}>
        <Text style={styles.achievementName}>{item.name}</Text>
        <Text style={styles.achievementDesc}>{item.description}</Text>
        <Text style={styles.unlockedDate}>Desbloqueado: {new Date(item.unlockedAt).toLocaleDateString()}</Text>
      </View>
      <TouchableOpacity style={styles.shareButton} onPress={() => handleShare(item)}>
        <Text style={styles.shareButtonText}>Compartir</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Logros Desbloqueados: {achievements.length}</Text>
      </View>

      {achievements.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🎯</Text>
          <Text style={styles.emptyText}>Completa tareas para desbloquear logros</Text>
        </View>
      ) : (
        <FlatList
          data={achievements}
          renderItem={renderAchievementCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.cardBg,
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  headerText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "bold",
  },
  listContent: {
    padding: 15,
  },
  achievementCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  achievementIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  achievementDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 6,
  },
  unlockedDate: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: "600",
  },
  shareButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginLeft: 10,
  },
  shareButtonText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: "bold",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    textAlign: "center",
  },
})
