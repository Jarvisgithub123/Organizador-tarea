"use client"

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  ScrollView,
  Animated,
} from "react-native"
import { useState, useRef } from "react"
import { COLORS } from "../constantes/colors"
import AnimatedTaskCard from "../components/AnimatedTaskCard"
import LevelUpAnimation from "../components/LevelUpAnimation"

export default function TasksScreen({ tasks, addTask, completeTask, failTask, deleteTask }) {
  const [filter, setFilter] = useState("active")
  const [modalVisible, setModalVisible] = useState(false)
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium" })
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [newLevel, setNewLevel] = useState(0)
  const fadeAnim = useRef(new Animated.Value(0)).current

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed && !task.failed
    if (filter === "completed") return task.completed
    if (filter === "failed") return task.failed
    return true
  })

  const handleAddTask = () => {
    if (newTask.title.trim()) {
      addTask(newTask)
      setNewTask({ title: "", description: "", priority: "medium" })
      setModalVisible(false)
    }
  }

  const handleCompleteTask = (taskId) => {
    completeTask(taskId)
    setShowLevelUp(true)
    setTimeout(() => setShowLevelUp(false), 2500)
  }

  const renderTaskCard = ({ item }) => (
    <AnimatedTaskCard task={item} onComplete={handleCompleteTask} onFail={failTask} onDelete={deleteTask} />
  )

  return (
    <View style={styles.container}>
      {/* Stats Bar */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Activas</Text>
          <Text style={styles.statValue}>{tasks.filter((t) => !t.completed && !t.failed).length}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Completadas</Text>
          <Text style={styles.statValue}>{tasks.filter((t) => t.completed).length}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Falladas</Text>
          <Text style={styles.statValue}>{tasks.filter((t) => t.failed).length}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {["active", "completed", "failed"].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === "active" ? "Activas" : f === "completed" ? "Completadas" : "Falladas"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tasks List */}
      {filteredTasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyText}>
            {filter === "active" ? "No hay tareas activas" : `No hay tareas ${filter}`}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          renderItem={renderTaskCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      )}

      {/* Add Task Button */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Add Task Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Nueva Tarea</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalForm}>
              <Text style={styles.label}>Título</Text>
              <TextInput
                style={styles.input}
                placeholder="Ingresa el título de la tarea"
                placeholderTextColor={COLORS.textSecondary}
                value={newTask.title}
                onChangeText={(text) => setNewTask({ ...newTask, title: text })}
              />

              <Text style={styles.label}>Descripción</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Descripción (opcional)"
                placeholderTextColor={COLORS.textSecondary}
                value={newTask.description}
                onChangeText={(text) => setNewTask({ ...newTask, description: text })}
                multiline={true}
                numberOfLines={4}
              />

              <Text style={styles.label}>Prioridad</Text>
              <View style={styles.priorityContainer}>
                {["low", "medium", "high"].map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[styles.priorityButton, newTask.priority === p && styles.priorityButtonActive]}
                    onPress={() => setNewTask({ ...newTask, priority: p })}
                  >
                    <Text
                      style={[styles.priorityButtonText, newTask.priority === p && styles.priorityButtonTextActive]}
                    >
                      {p === "low" ? "Baja" : p === "medium" ? "Media" : "Alta"}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.submitButton} onPress={handleAddTask}>
                <Text style={styles.submitButtonText}>Crear Tarea</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Level Up Animation */}
      <LevelUpAnimation visible={showLevelUp} onComplete={() => setShowLevelUp(false)} level={newLevel} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  statsBar: {
    flexDirection: "row",
    backgroundColor: COLORS.cardBg,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
    borderTopWidth: 2,
    borderTopColor: COLORS.primary,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.textSecondary,
    opacity: 0.3,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: "bold",
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  filterTextActive: {
    color: COLORS.secondary,
  },
  listContent: {
    paddingBottom: 100,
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
  },
  fab: {
    position: "absolute",
    bottom: 80,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    color: COLORS.secondary,
    fontSize: 32,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: COLORS.cardBg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.textSecondary,
    opacity: 0.2,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "bold",
  },
  closeButton: {
    color: COLORS.textSecondary,
    fontSize: 24,
  },
  modalForm: {
    padding: 20,
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: COLORS.text,
    fontSize: 14,
  },
  textArea: {
    textAlignVertical: "top",
    paddingTop: 12,
  },
  priorityContainer: {
    flexDirection: "row",
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
  },
  priorityButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  priorityButtonText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  priorityButtonTextActive: {
    color: COLORS.secondary,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 30,
  },
  submitButtonText: {
    color: COLORS.secondary,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
})
