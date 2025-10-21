"use client"

import { motion } from "framer-motion"
import { ProjectCard } from "./ProjectCard"

interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  year: string
  status: string
  image: string
}

interface ProjectsProps {
  projects: Project[]
}

export const Projects = ({ projects }: ProjectsProps) => {
  return (
    <section id="projects" className="py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl font-display mb-12 md:mb-20"
        >
          SELECTED WORKS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
