import { getProject, getOrganization, getMentor, getMentee } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { FolderKanban, Building2, GraduationCap, Users } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  const org = getOrganization(project.organization_id);
  const projMentors = project.mentors.map(getMentor).filter(Boolean);
  const projMentees = project.mentees.map(getMentee).filter(Boolean);

  return (
    <div className="space-y-12">
      <div className="flex items-start gap-4">
        <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 shrink-0">
          <FolderKanban className="w-12 h-12 text-purple-500" />
        </div>
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-4">{project.name}</h1>
          <div className="flex flex-wrap items-center gap-3">
            {org && (
              <Link href={`/organizations/${org.id}`}>
                <Badge variant="outline" className="flex items-center gap-1 hover:bg-zinc-800 cursor-pointer">
                  <Building2 className="w-3 h-3" /> {org.name}
                </Badge>
              </Link>
            )}
            <Badge>{project.year}</Badge>
            {project.term !== "Unknown" && <Badge>{project.term}</Badge>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-amber-400" />
            Mentors ({projMentors.length})
          </h2>
          <div className="grid gap-3">
            {projMentors.length > 0 ? projMentors.map((m) => m && (
              <Card key={m.id} href={`/mentors/${m.id}`} className="p-4">
                <h3 className="font-medium text-zinc-200">{m.name}</h3>
              </Card>
            )) : <p className="text-zinc-500 italic">No mentors listed.</p>}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400" />
            Mentees ({projMentees.length})
          </h2>
          <div className="grid gap-3">
            {projMentees.length > 0 ? projMentees.map((m) => m && (
              <Card key={m.id} href={`/mentees/${m.id}`} className="p-4">
                <h3 className="font-medium text-zinc-200">{m.name}</h3>
              </Card>
            )) : <p className="text-zinc-500 italic">No mentees listed.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
