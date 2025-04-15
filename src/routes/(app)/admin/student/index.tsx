import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/admin/student/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/auth/admin/student/"!</div>;
}
