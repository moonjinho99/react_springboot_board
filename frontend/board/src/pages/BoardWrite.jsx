import { useState } from "react";
import { createBoard } from "../api/boardApi";

export default function BoardWrite() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submit = async () => {
    await createBoard({ title, content });
    window.location.href = "/";
  };

  return (
    <div>
      <h2>글쓰기</h2>
      <input placeholder="title" onChange={(e) => setTitle(e.target.value)} />
      <textarea onChange={(e) => setContent(e.target.value)} />
      <button onClick={submit}>등록</button>
    </div>
  );
}
