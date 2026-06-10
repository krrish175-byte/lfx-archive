import { getMentor, getProject, getOrganization } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { GraduationCap, FolderKanban, Building2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function MentorDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mentor = getMentor(id);

  if (!mentor) {
    notFound();
  }

  const mentorProjects = mentor.projects.map(getProject).filter(Boolean);
  const mentorOrgs = mentor.organizations.map(getOrganization).filter(Boolean);

  return (
    <div className="space-y-12">
      <div className="flex items-center gap-4">
        <div className="p-4 rounded-full bg-amber-500/10 border border-amber-500/20">
          <GraduationCap className="w-12 h-12 text-amber-500" />
        </div>
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-zinc-100">{mentor.name}</h1>
          <div className="flex gap-4 mt-2 text-zinc-400">
            <span className="flex items-center gap-1"><FolderKanban className="w-4 h-4" /> {mentor.projects.length} Projects</span>
            <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {mentor.organizations.length} Organizations</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-400" />
            Organizations
          </h2>
          <div className="flex flex-wrap gap-2">
            {mentorOrgs.map((org) => org && (
              <Link key={org.id} href={`/organizations/${org.id}`}>
                <Badge variant="outline" className="px-3 py-1 text-sm hover:bg-zinc-800 cursor-pointer">
                  {org.name}
                </Badge>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-purple-400" />
            Projects Mentored
          </h2>
          <div className="grid gap-3">
            {mentorProjects.map((p) => p && (
              <Card key={p.id} href={`/projects/${p.id}`} className="p-4">
                <h3 className="font-medium text-zinc-200">{p.name}</h3>
                <div className="mt-2 flex gap-2">
                  <Badge>{p.year}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
