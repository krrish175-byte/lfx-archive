import organizationsData from "@/data/organizations_final.json";
import projectsData from "@/data/projects_final.json";
import mentorsData from "@/data/mentors_final.json";
import menteesData from "@/data/mentees_final.json";
import statsData from "@/data/final_statistics.json";

export type Organization = {
  id: string;
  name: string;
  projects: string[];
  mentors: string[];
  mentees: string[];
};

export type Project = {
  id: string;
  name: string;
  term: string;
  year: string;
  organization_id: string;
  skills: string[];
  mentors: string[];
  mentees: string[];
};

export type Mentor = {
  id: string;
  name: string;
  projects: string[];
  organizations: string[];
};

export type Mentee = {
  id: string;
  name: string;
  skills: string[];
  projects: string[];
  organizations: string[];
};

export const organizations = organizationsData as Organization[];
export const projects = projectsData as Project[];
export const mentors = mentorsData as Mentor[];
export const mentees = menteesData as Mentee[];
export const stats = statsData;

// Helpers
export function getOrganization(id: string) {
  return organizations.find((o) => o.id === id);
}

export function getProject(id: string) {
  return projects.find((p) => p.id === id);
}

export function getMentor(id: string) {
  return mentors.find((m) => m.id === id);
}

export function getMentee(id: string) {
  return mentees.find((m) => m.id === id);
}

// Search and Paginate
export function searchItems<T extends { name: string }>(
  items: T[],
  query: string,
  page: number = 1,
  limit: number = 20
) {
  const filtered = query
    ? items.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      )
    : items;

  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return {
    data: paginated,
    total: filtered.length,
    page,
    totalPages: Math.ceil(filtered.length / limit),
  };
}
