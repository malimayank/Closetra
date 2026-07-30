import Link from 'next/link';
import { Button } from '@veloura/ui';

const links = [
  { href: '/wardrobe', label: 'Wardrobe' },
  { href: '/outfits', label: 'Outfits' },
  { href: '/planner', label: 'Planner' }
];

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-[var(--veloura-bg)]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          Veloura
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">
              {link.label}
            </Link>
          ))}
        </nav>
        <Button variant="outline" size="sm">
          Sign in
        </Button>
      </div>
    </header>
  );
};
