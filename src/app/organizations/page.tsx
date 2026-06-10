import { organizations, searchItems } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Building2, FolderKanban, Users } from "lucide-react";
import Link from "next/link";

export default async function OrganizationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params?.q || "";
  const page = Number(params?.page) || 1;

  const { data, total, totalPages } = searchItems(organizations, q, page, 20);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-100 flex items-center gap-3">
          <Building2 className="w-10 h-10 text-blue-500" />
          Organizations
        </h1>
        <p className="text-zinc-400 max-w-2xl">
          Browse the {organizations.length} organizations that have participated in the LFX Mentorship program.
        </p>
      </div>

      <SearchBar placeholder="Search organizations by name..." />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((org) => (
          <Card key={org.id} href={`/organizations/${org.id}`} className="flex flex-col h-full">
            <h3 className="text-lg font-semibold text-zinc-100 mb-4 line-clamp-2">{org.name}</h3>
            <div className="mt-auto flex flex-wrap gap-4 text-sm text-zinc-400">
              <div className="flex items-center gap-1">
                <FolderKanban className="w-4 h-4" />
                <span>{org.projects.length} Projects</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{org.mentees.length} Mentees</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 text-zinc-500">
          No organizations found matching "{q}".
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
