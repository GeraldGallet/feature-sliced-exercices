import { createFileRoute } from "@tanstack/react-router";
import { ActionsPage } from "../../pages/actions-plan";

export const Route = createFileRoute("/actions")({
  component: RouteComponent,
});

function RouteComponent() {
  return <ActionsPage />;
}
