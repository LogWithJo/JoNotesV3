import { createFileRoute } from "@tanstack/react-router";
import Login from "../../pages/login/ui/login";

export const Route = createFileRoute("/login")({
  component: Login,
});
