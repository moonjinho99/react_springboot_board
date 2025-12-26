import { useState } from "react";
import { loginApi } from "../api/authApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const res = await loginApi({ email, password });
    localStorage.setItem("token", res.data);
    window.location.href = "/";
  };

  return (
    <div>
      <h2>로그인</h2>
      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        placeholder="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={submit}>로그인</button>
    </div>
  );
}
