"use client"

import { motion } from "framer-motion"

interface AnimatedTextProps {
  text: string
  delay?: number
}

export function AnimatedText({ text, delay = 0 }: AnimatedTextProps) {
  return (
    <span>
      {text.split(" ").map((word, w, words) => {
        // índice global de la primera letra de la palabra, para escalonar la animación
        const start = words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0)
        return (
          <span key={w}>
            {/* Cada palabra va entera: así el título nunca se corta en el medio de una palabra */}
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: delay + (start + i) * 0.03,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  style={{ display: "inline-block" }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        )
      })}
    </span>
  )
}
