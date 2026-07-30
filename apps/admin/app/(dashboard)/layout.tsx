import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="rounded-lg border p-4">
        <h2 className="mb-3 font-semibold">Admin</h2>
        <nav className="space-y-2 text-sm">
          <Link href="/" className="block rounded px-2 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            Dashboard
          </Link>
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}
