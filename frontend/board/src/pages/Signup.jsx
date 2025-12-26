import { useState } from "react";
import { signupApi } from "../api/authApi";

export default function Signup() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    nickname: "",
  });

  const submit = async () => {
    await signupApi(form);
    window.location.href = "/login";
  };

  return (
    <div>
      <h2>회원가입</h2>
      <input
        placeholder="email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="nickname"
        onChange={(e) => {
          setForm({ ...form, nickname: e.target.value });
        }}
      />
      <input
        type="password"
        placeholder="password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={submit}>가입</button>
    </div>
  );
}
