import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/admin/class/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/auth/admin/class/"!</div>;
}
