import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/admin/teacher/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/auth/admin/teacher/"!</div>;
}
