import Link from "next/link";
import { FolderGit2 } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl tracking-tight hover:opacity-80 transition-opacity">
          <FolderGit2 className="w-6 h-6 text-blue-400" />
          <span>LFX Archive</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium text-zinc-300">
          <Link href="/organizations" className="hover:text-white transition-colors">Organizations</Link>
          <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="/mentors" className="hover:text-white transition-colors">Mentors</Link>
          <Link href="/mentees" className="hover:text-white transition-colors">Mentees</Link>
        </div>
      </div>
    </nav>
  );
}
