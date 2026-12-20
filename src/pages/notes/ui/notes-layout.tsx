import { Outlet } from "@tanstack/react-router";
import { Sidebar } from "../../../widgets/sidebar";

function NotesLayout() {
  return (
    <>
      <Sidebar />
      <Outlet />
    </>
  );
}

export default NotesLayout;
