import { Card, Skeleton } from '@veloura/ui';

export default function WardrobePage() {
  return (
    <Card>
      <h1 className="text-2xl font-semibold">Wardrobe</h1>
      <p className="mt-2 text-sm text-[var(--veloura-muted)]">Wardrobe inventory and filtering module contract is active.</p>
      <div className="mt-4 grid gap-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </Card>
  );
}
