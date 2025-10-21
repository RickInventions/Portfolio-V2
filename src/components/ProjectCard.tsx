"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"

interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  year: string
  status: string
  image: string
}

interface ProjectCardProps {
  project: Project
  index: number
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    if (isInView) {
      // Stagger the animation
      setTimeout(() => setShouldAnimate(true), index * 150)
    }
  }, [isInView, index])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
      className="group relative inset-panel bg-surface overflow-hidden tracer-border transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
    >
      {shouldAnimate && (
        <>
          <div className="reveal-border absolute inset-0 pointer-events-none border-2 border-primary/20" />
          <div className="reveal-content">
            <div className="aspect-video bg-surface-elevated relative overflow-hidden">
              {project.image ? (
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-display text-muted/20">
                    {project.title
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </div>
                </div>
              )}
              <div className="absolute top-4 right-4 px-3 py-1 bg-primary stamped">
                <span className="text-xs font-ui text-primary-foreground">{project.status}</span>
              </div>
            </div>

            <div className="p-4 md:p-8">
              <div className="flex items-start justify-between mb-3 md:mb-4 gap-2">
                <h3 className="text-lg md:text-2xl font-ui text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {project.title}
                </h3>
                <span className="text-xs md:text-sm font-ui text-muted-foreground whitespace-nowrap">
                  {project.year}
                </span>
              </div>

              <p className="text-xs md:text-base text-muted-foreground mb-4 md:mb-6 leading-relaxed line-clamp-2 md:line-clamp-none">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 md:gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 md:px-3 py-0.5 md:py-1 bg-surface-elevated text-xs font-ui stamped text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  )
}
