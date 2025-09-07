import { trpc } from "@/shared/api";
import { useSession } from "next-auth/react";

type LeaveEventButtonProps = {
  eventId: number;
  onSuccess?: () => void;
};

export function LeaveEventButton({
  eventId,
  onSuccess,
}: LeaveEventButtonProps) {
  const { data: session } = useSession();
  const utils = trpc.useContext();

  const { mutate, isLoading } = trpc.event.leave.useMutation({
    onSuccess: () => {
      onSuccess?.();
      utils.event.findMany.invalidate();
    },
  });

  const handleClick = () => {
    mutate({ eventId });
  };

  return (
    <button
      className="h-10 px-6 font-semibold rounded-md bg-red-500 text-white disabled:opacity-50"
      onClick={handleClick}
      disabled={isLoading}
    >
      Покинуть
    </button>
  );
}
