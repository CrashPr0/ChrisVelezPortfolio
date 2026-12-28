import { projects } from "@/data/projects";

/** Homepage Selected Projects, in their featured order. */
export const featuredProjects = projects
  .filter((project) => project.featured != null)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

/** Every project: featured ones first, then the rest as listed in the data file. */
export const orderedProjects = [
  ...featuredProjects,
  ...projects.filter((project) => project.featured == null)
];
