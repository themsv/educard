import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/admin/student/create")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/(app)/admin/student/create"!</div>;
}
