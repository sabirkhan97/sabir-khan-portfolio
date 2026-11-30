import projectData from '../../data/projects.json';
import type { Project } from '../types';

// Static JSON is bundled with the site. Update data/projects.json and redeploy
// whenever you want to publish changes to the public portfolio.
export async function getProjects(): Promise<Project[]> {
  return projectData as Project[];
}

// A static Vercel site cannot write back to its deployed files. The admin
// editor therefore downloads the updated JSON for the owner to replace manually.
export async function saveProjects(projects: Project[]): Promise<void> {
  const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'projects.json';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
