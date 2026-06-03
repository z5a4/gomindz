import KanbanBoard from '@/components/KanbanBoard';

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  
  return (
    <main className="font-sans">
      <KanbanBoard projectId={id} />
    </main>
  );
}
