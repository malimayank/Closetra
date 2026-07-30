import Link from 'next/link';
import { Badge, Button, Card } from '@veloura/ui';
import { FadeIn } from '@/components/fade-in';

export default function MarketingPage() {
  return (
    <FadeIn>
      <section className="grid gap-6">
        <Badge>Veloura · Premium Beta Foundation</Badge>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          Elevate your wardrobe with AI-native styling intelligence.
        </h1>
        <p className="max-w-2xl text-lg text-[var(--veloura-muted)]">
          Veloura unifies wardrobe organization, outfit planning, and contextual recommendations into one elegant experience.
        </p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/wardrobe">Open App</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/planner">Plan an Outfit</Link>
          </Button>
        </div>
        <Card>
          <p className="text-sm text-[var(--veloura-muted)]">
            Foundation modules ship with typed contracts, runtime validation, and secure architecture wiring.
          </p>
        </Card>
      </section>
    </FadeIn>
  );
}
