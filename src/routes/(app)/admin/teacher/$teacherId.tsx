import { createFileRoute, useParams } from "@tanstack/react-router";
import useGetTeacher from "api/useGetTeacher";

export const Route = createFileRoute("/(app)/admin/teacher/$teacherId")({
  component: FeatureTeacherInfo,
});

function FeatureTeacherInfo() {
  const { teacherId = "" } = useParams({ strict: false });
  const { data } = useGetTeacher(teacherId);
  return (
    <div>
      <p>Hello {`/(app)/admin/teacher/${teacherId}!`}</p>
      <p>{JSON.stringify({ data })}</p>
    </div>
  );
}
