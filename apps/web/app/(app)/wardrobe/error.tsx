'use client';

import { Button, Card } from '@veloura/ui';

export default function WardrobeError({ reset }: { reset: () => void }) {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Unable to load wardrobe</h2>
      <Button className="mt-4" onClick={reset}>
        Retry
      </Button>
    </Card>
  );
}
