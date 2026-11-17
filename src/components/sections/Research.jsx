import projects from '../../data/projects.js';
import { sectionHeadings } from '../../data/siteContent.js';
import useProjectModal from '../../hooks/useProjectModal.js';
import ProjectCard from '../ui/ProjectCard.jsx';
import ProjectModal from '../ui/ProjectModal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Research() {
  const { project, openProject, closeProject } = useProjectModal();
  const researchProjects = projects.filter((item) => item.category === 'research');

  return (
    <>
      <section id="research">
        <SectionHeading {...sectionHeadings.research} />
        <div className="projects" id="rgrid" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
          {researchProjects.map((item) => (
            <ProjectCard key={item.id} project={item} onSelect={openProject} />
          ))}
        </div>
      </section>
      <ProjectModal project={project} onClose={closeProject} />
    </>
  );
}
