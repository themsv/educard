import { createFileRoute, useParams } from "@tanstack/react-router";
import useGetClass from "api/useGetClass";

export const Route = createFileRoute("/(app)/admin/class/$classId/")({
  component: ViewClass,
});

function ViewClass() {
  const { classId = "" } = useParams({ strict: false });
  const { data: detail, isPending } = useGetClass(classId);
  return (
    <div>
      <p>Hello "/(app)/admin/class/$classId/"!</p>
      <p>
        {classId}-{isPending}
      </p>
      <p>{JSON.stringify(detail)}</p>
    </div>
  );
}
