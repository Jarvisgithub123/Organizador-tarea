import { Vibration } from "react-native"

export const successHaptic = async () => {
  try {
    // Short vibration pattern for success
    Vibration.vibrate(50)
  } catch (error) {
    console.error("[v0] Haptic error:", error)
  }
}

export const warningHaptic = async () => {
  try {
    // Medium vibration pattern for warning
    Vibration.vibrate([0, 100, 50, 100])
  } catch (error) {
    console.error("[v0] Haptic error:", error)
  }
}

export const errorHaptic = async () => {
  try {
    // Long vibration pattern for error
    Vibration.vibrate([0, 150, 100, 150])
  } catch (error) {
    console.error("[v0] Haptic error:", error)
  }
}

export const lightImpact = async () => {
  try {
    // Light tap vibration
    Vibration.vibrate(30)
  } catch (error) {
    console.error("[v0] Haptic error:", error)
  }
}
