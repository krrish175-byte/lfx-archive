import { mentees, searchItems } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Users, FolderKanban, Building2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function MenteesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params?.q || "";
  const page = Number(params?.page) || 1;

  // Enhance search to look into skills as well
  const filteredMentees = q
    ? mentees.filter((m) =>
        m.name.toLowerCase().includes(q.toLowerCase()) ||
        m.skills.some((s) => s.toLowerCase().includes(q.toLowerCase()))
      )
    : mentees;

  const limit = 20;
  const start = (page - 1) * limit;
  const data = filteredMentees.slice(start, start + limit);
  const totalPages = Math.ceil(filteredMentees.length / limit);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-100 flex items-center gap-3">
          <Users className="w-10 h-10 text-emerald-500" />
          Mentees
        </h1>
        <p className="text-zinc-400 max-w-2xl">
          Browse {mentees.length} mentees who have participated in the LFX Mentorship program. Search by name or skill.
        </p>
      </div>

      <SearchBar placeholder="Search mentees by name or skill (e.g. Python, Kubernetes)..." />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((mentee) => (
          <Card key={mentee.id} href={`/mentees/${mentee.id}`} className="flex flex-col h-full">
            <h3 className="text-lg font-semibold text-zinc-100 mb-2">{mentee.name}</h3>
            {mentee.skills.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {mentee.skills.slice(0, 3).map((skill, idx) => (
                  <Badge key={idx} variant="outline" className="text-[10px] py-0">{skill}</Badge>
                ))}
                {mentee.skills.length > 3 && (
                  <span className="text-xs text-zinc-500 ml-1">+{mentee.skills.length - 3}</span>
                )}
              </div>
            )}
            <div className="mt-auto flex flex-wrap gap-4 text-sm text-zinc-400 pt-4 border-t border-zinc-800">
              <div className="flex items-center gap-1">
                <FolderKanban className="w-4 h-4" />
                <span>{mentee.projects.length} Projects</span>
              </div>
              <div className="flex items-center gap-1">
                <Building2 className="w-4 h-4" />
                <span>{mentee.organizations.length} Orgs</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 text-zinc-500">
          No mentees found matching "{q}".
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
