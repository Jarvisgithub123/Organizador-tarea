"use client"

import { View, Text, StyleSheet, TouchableOpacity, Animated } from "react-native"
import { useEffect, useRef } from "react"
import { COLORS } from "../constantes/colors"
import { successHaptic, lightImpact } from "../services/haptics"
import { playSound } from "../services/audio"

export default function AnimatedTaskCard({ task, onComplete, onFail, onDelete }) {
  const scaleAnim = useRef(new Animated.Value(1)).current
  const opacityAnim = useRef(new Animated.Value(1)).current
  const slideAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start()
  }, [])

  const handleComplete = async () => {
    await successHaptic()
    await playSound("success")

    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()

    setTimeout(() => onComplete(task.id), 150)
  }

  const handleFail = async () => {
    await lightImpact()
    await playSound("fail")
    onFail(task.id)
  }

  const handleDelete = async () => {
    await lightImpact()

    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => onDelete(task.id))
  }

  const priorityColors = {
    low: COLORS.success,
    medium: COLORS.warning,
    high: COLORS.primary,
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: opacityAnim,
          transform: [
            {
              translateX: slideAnim.interpolate({
                inputRange: [-1, 0, 1],
                outputRange: [-20, 0, 20],
              }),
            },
            { scale: scaleAnim },
          ],
        },
      ]}
    >
      <View style={[styles.card, { borderLeftColor: priorityColors[task.priority] }]}>
        <View style={styles.content}>
          <Text style={styles.title}>{task.title}</Text>
          {task.description && <Text style={styles.description}>{task.description}</Text>}
          <View style={styles.priorityBadge}>
            <Text style={styles.priorityText}>{task.priority.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.button, styles.completeButton]} onPress={handleComplete}>
            <Text style={styles.buttonText}>✓</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.failButton]} onPress={handleFail}>
            <Text style={styles.buttonText}>✕</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
            <Text style={styles.buttonText}>🗑</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 15,
    marginVertical: 8,
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  title: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 8,
  },
  priorityBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  priorityText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    marginLeft: 10,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  completeButton: {
    backgroundColor: COLORS.success,
  },
  failButton: {
    backgroundColor: COLORS.warning,
  },
  deleteButton: {
    backgroundColor: "#555",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
  },
})
