import { Card, Tabs, TabsContent, TabsList, TabsTrigger } from '@veloura/ui';

export default function PlannerPage() {
  return (
    <Card>
      <h1 className="text-2xl font-semibold">Planner</h1>
      <Tabs defaultValue="week" className="mt-4">
        <TabsList>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
        </TabsList>
        <TabsContent value="week" className="mt-3 text-sm text-[var(--veloura-muted)]">
          Weekly planning pipeline ready for recommendation orchestration.
        </TabsContent>
        <TabsContent value="month" className="mt-3 text-sm text-[var(--veloura-muted)]">
          Monthly planning view contract prepared for calendar integrations.
        </TabsContent>
      </Tabs>
    </Card>
  );
}
