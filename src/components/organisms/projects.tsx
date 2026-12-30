import { ProjectItem } from '@/components/molecules/project-item'
import { entries, projects } from '@/data/content'
import { formatPeriod } from '@/lib/timeline'

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-7.5 pt-18">
      <h2 className="mb-4.5 text-[clamp(1.7rem,3vw,2.25rem)] tracking-[-.02em]">Projects</h2>
      {projects.map((project) => {
        const { name, from, to } = entries.find((entry) => entry.id === project.id)!
        return <ProjectItem key={project.id} project={project} name={name} period={formatPeriod(from, to)} />
      })}
    </section>
  )
}
