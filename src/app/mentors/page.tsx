import { mentors, searchItems } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { GraduationCap, FolderKanban, Building2 } from "lucide-react";
import Link from "next/link";

export default async function MentorsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params?.q || "";
  const page = Number(params?.page) || 1;

  const { data, total, totalPages } = searchItems(mentors, q, page, 20);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-100 flex items-center gap-3">
          <GraduationCap className="w-10 h-10 text-amber-500" />
          Mentors
        </h1>
        <p className="text-zinc-400 max-w-2xl">
          Browse {mentors.length} mentors who have guided projects in the LFX Mentorship program.
        </p>
      </div>

      <SearchBar placeholder="Search mentors by name..." />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((mentor) => (
          <Card key={mentor.id} href={`/mentors/${mentor.id}`} className="flex flex-col h-full">
            <h3 className="text-lg font-semibold text-zinc-100 mb-4">{mentor.name}</h3>
            <div className="mt-auto flex flex-wrap gap-4 text-sm text-zinc-400 pt-4 border-t border-zinc-800">
              <div className="flex items-center gap-1">
                <FolderKanban className="w-4 h-4" />
                <span>{mentor.projects.length} Projects</span>
              </div>
              <div className="flex items-center gap-1">
                <Building2 className="w-4 h-4" />
                <span>{mentor.organizations.length} Orgs</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 text-zinc-500">
          No mentors found matching "{q}".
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
