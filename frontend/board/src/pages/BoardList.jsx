import { useEffect, useState } from "react";
import { getBoards } from "../api/boardApi";
import { isLogin, logout } from "../utils/auth";

export default function BoardList() {
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    getBoards().then((res) => setBoards(res.data));
  }, []);

  return (
    <div>
      <h2>게시판</h2>
      {isLogin() && <button onClick={logout}>로그아웃</button>}
      <ul>
        {boards.map((b) => (
          <li key={b.id}>
            <a href={`/boards/${b.id}`}>{b.title}</a>
          </li>
        ))}
      </ul>
      {isLogin() && <a href="/write">글쓰기</a>}
    </div>
  );
}
