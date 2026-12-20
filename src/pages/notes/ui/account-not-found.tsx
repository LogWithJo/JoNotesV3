import { Link } from "@tanstack/react-router";

function AccountNotFound() {
  return (
    <div>
      Account not found
      <Link to="/login">sign out</Link>
    </div>
  );
}

export default AccountNotFound;
