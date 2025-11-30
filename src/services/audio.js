// Audio service for sound effects - Simplified version without external dependencies
let soundEnabled = true

export const initializeAudio = async () => {
  // Audio initialization - no external dependencies needed
  console.log("[v0] Audio service initialized (local mode)")
}

export const playSound = async (soundName) => {
  // Sound playback disabled in local mode
  if (soundEnabled) {
    console.log("[v0] Sound would play:", soundName)
  }
}

export const stopAllSounds = async () => {
  // Stop all sounds
  console.log("[v0] All sounds stopped")
}

export const unloadAllSounds = async () => {
  // Unload all sounds
  console.log("[v0] All sounds unloaded")
}

export const toggleSound = (enabled) => {
  soundEnabled = enabled
}

export const isSoundEnabled = () => soundEnabled
