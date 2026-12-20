import { Outlet } from "@tanstack/react-router";
import SideBar from "../../../wedgits/sidebar/ui/sidebar";

function NotesLayout() {
  return (
    <>
      <SideBar />
      <Outlet />
    </>
  );
}

export default NotesLayout;
