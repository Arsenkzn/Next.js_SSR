import { EditEventForm } from "@/features/edit-event";
import { trpc } from "@/shared/api";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function EditEventPage() {
  const router = useRouter();

  if (!router.isReady) {
    return <div>Загрузка...</div>;
  }

  const id = Number(router.query.id);

  if (isNaN(id)) {
    return <div>Неверный ID события</div>;
  }

  const { data: event, isLoading } = trpc.event.findUnique.useQuery(
    { id },
    { enabled: !!id }
  );

  if (isLoading) return <div>Загрузка события...</div>;
  if (!event) return <div>Событие не найдено</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Редактирование события</h1>
      <EditEventForm
        event={{
          id,
          title: event.title,
          description: event.description,
          date: event.date,
        }}
        onCancel={() => router.push(`/events/${id}`)}
      />
    </div>
  );
}
