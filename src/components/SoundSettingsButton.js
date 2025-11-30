"use client"

import { TouchableOpacity, Text, StyleSheet, Alert } from "react-native"
import { useState } from "react"
import { COLORS } from "../constantes/colors"
import { playSound } from "../services/audio"

export default function SoundSettingsButton() {
  const [soundEnabled, setSoundEnabled] = useState(true)

  const handleToggleSound = async () => {
    setSoundEnabled(!soundEnabled)
    if (!soundEnabled) {
      await playSound("click")
    }
    Alert.alert("Sonidos", soundEnabled ? "Sonidos desactivados" : "Sonidos activados")
  }

  return (
    <TouchableOpacity style={styles.button} onPress={handleToggleSound}>
      <Text style={styles.icon}>{soundEnabled ? "🔊" : "🔇"}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.cardBg,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  icon: {
    fontSize: 20,
  },
})
