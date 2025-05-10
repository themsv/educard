import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/admin/student/$studentId/update")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/(app)/admin/student/$studentId/update"!</div>;
}
