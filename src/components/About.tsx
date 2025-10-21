"use client"

import { motion } from "framer-motion"

interface AboutProps {
  about: {
    title: string
    description: string
    principles: string[]
    image?: string
  }
}

export const About = ({ about }: AboutProps) => {
  return (
    <section className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-7xl font-display mb-8 md:mb-12">{about.title}</h2>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <div>
              {about.image && (
                <div className="mb-6 md:mb-8 rounded-lg overflow-hidden">
                  <img
                    src={about.image || "/placeholder.svg"}
                    alt={about.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">{about.description}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-ui text-secondary mb-6">CORE PRINCIPLES</h3>
              {about.principles.map((principle, index) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 bg-primary flex-shrink-0" />
                  <span className="text-sm md:text-base text-foreground font-ui">{principle}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
