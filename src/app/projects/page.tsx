import { projects, searchItems, getOrganization } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { FolderKanban, Users, GraduationCap, Building2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params?.q || "";
  const page = Number(params?.page) || 1;

  const { data, total, totalPages } = searchItems(projects, q, page, 20);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-100 flex items-center gap-3">
          <FolderKanban className="w-10 h-10 text-purple-500" />
          Projects
        </h1>
        <p className="text-zinc-400 max-w-2xl">
          Browse through {projects.length} open source projects that have been part of the mentorship program.
        </p>
      </div>

      <SearchBar placeholder="Search projects by name..." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {data.map((project) => {
          const org = getOrganization(project.organization_id);
          return (
            <Card key={project.id} href={`/projects/${project.id}`} className="flex flex-col h-full">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h3 className="text-lg font-semibold text-zinc-100 line-clamp-2">{project.name}</h3>
                <Badge variant="outline" className="whitespace-nowrap">{project.year}</Badge>
              </div>
              {org && (
                <div className="flex items-center gap-2 text-sm text-zinc-400 mb-4">
                  <Building2 className="w-4 h-4" />
                  <span>{org.name}</span>
                </div>
              )}
              <div className="mt-auto flex flex-wrap gap-4 text-sm text-zinc-500 pt-4 border-t border-zinc-800">
                <div className="flex items-center gap-1">
                  <GraduationCap className="w-4 h-4" />
                  <span>{project.mentors.length} Mentors</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{project.mentees.length} Mentees</span>
                </div>
                {project.term !== "Unknown" && (
                  <Badge>{project.term}</Badge>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 text-zinc-500">
          No projects found matching "{q}".
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {page > 1 && (
            <Link href={`?q=${q}&page=${page - 1}`} className="px-4 py-2 bg-zinc-800 rounded-lg text-sm hover:bg-zinc-700 transition-colors">
              Previous
            </Link>
          )}
          <span className="px-4 py-2 text-zinc-400 text-sm">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link href={`?q=${q}&page=${page + 1}`} className="px-4 py-2 bg-zinc-800 rounded-lg text-sm hover:bg-zinc-700 transition-colors">
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
