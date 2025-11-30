"use client"

import { View, Animated } from "react-native"
import { useEffect, useRef } from "react"

export default function ConfettiExplosion() {
  const particleRefs = useRef([])

  useEffect(() => {
    // Create particles inside effect
    const particles = Array.from({ length: 20 }).map(() => ({
      id: Math.random(),
      x: new Animated.Value(0),
      y: new Animated.Value(0),
      opacity: new Animated.Value(1),
    }))

    particles.forEach((particle, index) => {
      const angle = (index / particles.length) * Math.PI * 2
      const velocity = 100 + Math.random() * 100
      const endX = Math.cos(angle) * velocity
      const endY = Math.sin(angle) * velocity

      Animated.parallel([
        Animated.timing(particle.x, {
          toValue: endX,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(particle.y, {
          toValue: endY,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(particle.opacity, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start()
    })

    // Store particles in ref for rendering
    particleRefs.current = particles
  }, [])

  return (
    <View
      style={{ position: "absolute", width: "100%", height: "100%", justifyContent: "center", alignItems: "center" }}
    >
      {particleRefs.current.map((particle, index) => (
        <Animated.View
          key={particle.id}
          ref={(ref) => {
            if (ref) particleRefs.current[index] = ref
          }}
          style={{
            position: "absolute",
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: ["#E30613", "#FFD700", "#4CAF50"][Math.floor(Math.random() * 3)],
            opacity: particle.opacity,
            transform: [{ translateX: particle.x }, { translateY: particle.y }],
          }}
        />
      ))}
    </View>
  )
}
