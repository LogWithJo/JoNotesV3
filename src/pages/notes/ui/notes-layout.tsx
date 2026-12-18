import { Outlet } from "@tanstack/react-router";
import SideBar from "../../../shared/ui/sidebar";

function NotesLayout() {
  return (
    <>
      <SideBar />
      <Outlet />
    </>
  );
}

export default NotesLayout;
