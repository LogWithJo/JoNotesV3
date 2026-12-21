import { Link } from "@tanstack/react-router";

function Fallback({ title, message }: { title: string; message: string }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to="/notes">Back to notes</Link>
    </main>
  );
}
export function PageNotFound() {
  return (
    <Fallback
      title="Page not found"
      message="The page you requested does not exist."
    />
  );
}
export function NoteNotFound() {
  return (
    <Fallback
      title="Note not found"
      message="This note may have been deleted or you may not have access to it."
    />
  );
}
