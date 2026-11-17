import projects from '../../data/projects.js';
import { sectionHeadings } from '../../data/siteContent.js';
import useProjectModal from '../../hooks/useProjectModal.js';
import ProjectCard from '../ui/ProjectCard.jsx';
import ProjectModal from '../ui/ProjectModal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Projects() {
  const { project, openProject, closeProject } = useProjectModal();
  const webAndHardware = projects.filter((item) => item.category !== 'research');

  return (
    <>
      <section id="projects">
        <SectionHeading {...sectionHeadings.projects} />
        <div className="projects">
          {webAndHardware.map((item) => (
            <ProjectCard key={item.id} project={item} onSelect={openProject} />
          ))}
        </div>
      </section>
      <ProjectModal project={project} onClose={closeProject} />
    </>
  );
}
