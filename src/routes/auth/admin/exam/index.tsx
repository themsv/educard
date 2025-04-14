import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/admin/exam/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/auth/admin/exam/"!</div>;
}
