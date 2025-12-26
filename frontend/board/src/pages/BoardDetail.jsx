import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBoard } from "../api/boardApi";

export default function BoardDetail() {
  const { id } = useParams();
  const [board, setBoards] = useState(null);

  useEffect(() => {
    getBoard(id).then((res) => setBoards(res.data));
  }, [id]);

  if (!board) return null;

  return (
    <div>
      <h2>{board.title}</h2>
      <p>{board.content}</p>
    </div>
  );
}
