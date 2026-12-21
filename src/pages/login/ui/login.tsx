import { useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useLogin } from "../../../features/user-login";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const login = useLogin();
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      await login.mutateAsync({ email, password, name });
      await navigate({ to: "/notes" });
    } catch {
      setError("Could not sign in. Please check your credentials.");
    }
  }
  return <main></main>;
}

export default Login;
