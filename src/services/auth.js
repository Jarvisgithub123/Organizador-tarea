import { auth } from "./firebase"
import { signInAnonymously } from "firebase/auth"

export const authenticateAnonymously = async () => {
  try {
    const userCredential = await signInAnonymously(auth)
    console.log("[v0] User authenticated anonymously:", userCredential.user.uid)
    return userCredential.user
  } catch (error) {
    console.error("[v0] Authentication error:", error)
    throw error
  }
}

export const getCurrentUser = () => {
  return auth.currentUser
}
