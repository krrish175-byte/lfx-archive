import { getOrganization, getProject } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Building2, FolderKanban, Users, GraduationCap } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function OrganizationDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const org = getOrganization(id);

  if (!org) {
    notFound();
  }

  // Hydrate projects
  const orgProjects = org.projects
    .map(getProject)
    .filter(Boolean)
    .sort((a, b) => b!.year.localeCompare(a!.year));

  return (
    <div className="space-y-12">
      <div className="flex items-center gap-4">
        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
          <Building2 className="w-12 h-12 text-blue-500" />
        </div>
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-zinc-100">{org.name}</h1>
          <div className="flex gap-4 mt-2 text-zinc-400">
            <span className="flex items-center gap-1"><FolderKanban className="w-4 h-4" /> {org.projects.length} Projects</span>
            <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" /> {org.mentors.length} Mentors</span>
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {org.mentees.length} Mentees</span>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <FolderKanban className="w-6 h-6 text-purple-400" />
          Projects ({orgProjects.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orgProjects.map((p) => p && (
            <Card key={p.id} href={`/projects/${p.id}`}>
              <h3 className="font-medium text-zinc-200 line-clamp-2">{p.name}</h3>
              <div className="mt-4 flex gap-2">
                <Badge>{p.year}</Badge>
                <Badge variant="outline">{p.term}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
