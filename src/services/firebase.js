
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { initializeAuth, getReactNativePersistence } from "firebase/auth"
import AsyncStorage from "@react-native-async-storage/async-storage"

// Tu configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBZCreLq8Ab-y7Z97ktnSvflpU4n-4i64w",
  authDomain: "organizador-tarea.firebaseapp.com",
  projectId: "organizador-tarea",
  storageBucket: "organizador-tarea.firebasestorage.app",
  messagingSenderId: "385288786785",
  appId: "1:385288786785:web:ad225d2108b4037aec6b20",
  measurementId: "G-TTQ9LH2GRD",
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig)

// Inicializar Firestore (base de datos)
export const db = getFirestore(app)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
})

export default app
