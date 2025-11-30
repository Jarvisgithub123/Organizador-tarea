"use client"

import { Animated } from "react-native"
import { useEffect, useRef } from "react"

export default function PulseAnimation({ children, color = "#E30613" }) {
  const pulseAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    ).start()
  }, [])

  return (
    <Animated.View
      style={{
        opacity: pulseAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.5, 1],
        }),
      }}
    >
      {children}
    </Animated.View>
  )
}
