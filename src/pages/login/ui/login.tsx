import { useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useLogin } from "../../../features/user-login";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const login = useLogin();
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await login.mutateAsync({ email, password, name });
      await navigate({ to: "/notes" });
    } catch {
      setError("Could not sign in. Please check your credentials.");
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="name"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        name="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" disabled={login.isPending}>
        {login.isPending ? "Signing in..." : "submit"}
      </button>

      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export default Login;
