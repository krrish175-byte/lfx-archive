import { getMentee, getProject, getOrganization } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Users, FolderKanban, Building2, Code2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function MenteeDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mentee = getMentee(id);

  if (!mentee) {
    notFound();
  }

  const menteeProjects = mentee.projects.map(getProject).filter(Boolean);
  const menteeOrgs = mentee.organizations.map(getOrganization).filter(Boolean);

  return (
    <div className="space-y-12">
      <div className="flex items-center gap-4">
        <div className="p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <Users className="w-12 h-12 text-emerald-500" />
        </div>
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-zinc-100">{mentee.name}</h1>
          <div className="flex gap-4 mt-2 text-zinc-400">
            <span className="flex items-center gap-1"><FolderKanban className="w-4 h-4" /> {mentee.projects.length} Projects</span>
            <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {mentee.organizations.length} Organizations</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-8">
          {mentee.skills.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-zinc-400" />
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {mentee.skills.map((skill, idx) => (
                  <Badge key={idx}>{skill}</Badge>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              Organizations
            </h2>
            <div className="flex flex-wrap gap-2">
              {menteeOrgs.map((org) => org && (
                <Link key={org.id} href={`/organizations/${org.id}`}>
                  <Badge variant="outline" className="px-3 py-1 text-sm hover:bg-zinc-800 cursor-pointer">
                    {org.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-purple-400" />
            Projects
          </h2>
          <div className="grid gap-3">
            {menteeProjects.map((p) => p && (
              <Card key={p.id} href={`/projects/${p.id}`} className="p-4">
                <h3 className="font-medium text-zinc-200">{p.name}</h3>
                <div className="mt-2 flex gap-2">
                  <Badge>{p.year}</Badge>
                  {p.term !== "Unknown" && <Badge variant="outline">{p.term}</Badge>}
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
