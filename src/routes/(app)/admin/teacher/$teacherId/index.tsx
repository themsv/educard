import { createFileRoute, useParams } from "@tanstack/react-router";
import useGetTeacher from "api/useGetTeacher";

export const Route = createFileRoute("/(app)/admin/teacher/$teacherId/")({
  component: ViewTeacher,
});

function ViewTeacher() {
  const { teacherId = "" } = useParams({ strict: false });
  const { data: detail, isPending } = useGetTeacher(teacherId);
  return (
    <div>
      <p>Hello "/(app)/admin/class/$classId/"!</p>
      <p>
        {teacherId}-{isPending}
      </p>
      <p>{JSON.stringify(detail)}</p>
    </div>
  );
}
