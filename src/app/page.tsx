import { stats } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { SearchBar } from "@/components/ui/SearchBar";
import { Users, GraduationCap, FolderKanban, Building2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const statCards = [
    { title: "Organizations", value: stats.top_organizations_by_projects.length, icon: Building2, href: "/organizations", color: "text-blue-400" },
    { title: "Projects", value: stats.most_active_years.reduce((acc, curr) => acc + (curr[1] as number), 0), icon: FolderKanban, href: "/projects", color: "text-purple-400" },
    { title: "Mentors", value: stats.top_mentors_by_projects.length, icon: GraduationCap, href: "/mentors", color: "text-amber-400" },
    { title: "Mentees", value: "2,000+", icon: Users, href: "/mentees", color: "text-emerald-400" }, // Mocked roughly from data
  ];

  return (
    <div className="flex flex-col gap-16 py-12">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center space-y-8 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 pb-2">
          The LFX Mentorship Archive
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
          Explore the rich history of the Linux Foundation's mentorship programs. Discover projects, connect with mentors, and explore organizations driving open source forward.
        </p>
        
        {/* Global Search -> Routes to Projects by default for MVP */}
        <div className="w-full max-w-2xl mt-8">
          <form action="/projects" className="relative w-full">
            <SearchBar placeholder="Search for projects, technologies, or keywords..." />
          </form>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="flex items-center gap-6 group">
              <div className={`p-4 rounded-2xl bg-zinc-800/50 group-hover:bg-zinc-800 transition-colors ${stat.color}`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-400">{stat.title}</p>
                <p className="text-3xl font-bold text-zinc-100">{stat.value}</p>
              </div>
            </Card>
          </Link>
        ))}
      </section>

      {/* Top Skills & Active Years */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-6 rounded-full bg-blue-500"></span>
            Most Common Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {stats.most_common_skills.slice(0, 20).map((skill) => (
              <Link key={skill[0]} href={`/mentees?q=${encodeURIComponent(skill[0])}`}>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-sm hover:bg-zinc-700 transition-colors cursor-pointer text-zinc-300">
                  {skill[0]} <span className="ml-2 text-zinc-500 text-xs">{skill[1]}</span>
                </span>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-6 rounded-full bg-purple-500"></span>
            Most Active Years
          </h3>
          <div className="space-y-4">
            {stats.most_active_years.map((year) => (
              <div key={year[0]} className="flex items-center justify-between">
                <span className="text-zinc-300 font-medium">{year[0]}</span>
                <div className="flex-1 mx-4 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full" 
                    style={{ width: `${((year[1] as number) / (stats.most_active_years[0][1] as number)) * 100}%` }}
                  />
                </div>
                <span className="text-zinc-400 text-sm tabular-nums w-8 text-right">{year[1]}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
