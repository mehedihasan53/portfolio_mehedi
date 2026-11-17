import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';

export default function useProjectModal() {
  const [project, setProject] = useState(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (project) lenis.stop();
    else lenis.start();
  }, [lenis, project]);

  return {
    project,
    openProject: setProject,
    closeProject: () => setProject(null),
  };
}
