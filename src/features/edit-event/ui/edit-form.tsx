"use client";

import { CreateEventSchema } from "@/shared/api";
import { trpc } from "@/shared/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

const EditEventSchema = CreateEventSchema.extend({
  id: z.number(),
});

type EditEventFormProps = {
  event: {
    id: number;
    title: string;
    description: string | null;
    date: Date;
  };
  onCancel: () => void;
};

export function EditEventForm({ event, onCancel }: EditEventFormProps) {
  const router = useRouter();
  const utils = trpc.useContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof EditEventSchema>>({
    resolver: zodResolver(EditEventSchema),
    defaultValues: {
      id: event.id,
      title: event.title,
      description: event.description || "",
      date: event.date.toISOString().split("T")[0],
    },
  });

  const { mutate, isLoading } = trpc.event.update.useMutation({
    onSuccess: () => {
      utils.event.findMany.invalidate();
      utils.event.findUnique.invalidate({ id: event.id });
      router.push(`/events/${event.id}`);
    },
  });

  const onSubmit = (data: z.infer<typeof EditEventSchema>) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <input type="hidden" {...register("id")} />

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Название
        </label>
        <input
          {...register("title")}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
        />
        {errors.title && (
          <p className="text-red-500 text-sm">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Описание
        </label>
        <textarea
          {...register("description")}
          rows={4}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Дата</label>
        <input
          type="date"
          {...register("date")}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
        />
        {errors.date && (
          <p className="text-red-500 text-sm">{errors.date.message}</p>
        )}
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {isLoading ? "Сохранение..." : "Сохранить"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md bg-gray-300 px-4 py-2"
        >
          Отмена
        </button>
      </div>
    </form>
  );
}
