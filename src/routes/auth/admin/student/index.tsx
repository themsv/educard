import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/admin/student/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/auth/admin/student/"!</div>;
}
