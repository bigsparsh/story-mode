// Simple in-memory storage for projects
// In production, you'd want to use a database

export interface Project {
  id: string;
  userId: string;
  name: string;
  description: string;
  audioUrl?: string;
  createdAt: Date;
}

// This is a simple in-memory store - data will reset on server restart
// For production, use a database like Prisma + PostgreSQL
const projects: Map<string, Project> = new Map();

export function getProjectsByUserId(userId: string): Project[] {
  return Array.from(projects.values()).filter((p) => p.userId === userId);
}

export function getProjectById(id: string): Project | undefined {
  return projects.get(id);
}

export function createProject(project: Project): Project {
  projects.set(project.id, project);
  return project;
}

export function updateProject(id: string, updates: Partial<Project>): Project | undefined {
  const project = projects.get(id);
  if (project) {
    const updated = { ...project, ...updates };
    projects.set(id, updated);
    return updated;
  }
  return undefined;
}

export function deleteProject(id: string): boolean {
  return projects.delete(id);
}
