import axios from "./axios";

export const getBoards = () => axios.get("/api/boards");

export const getBoard = (id) => axios.get(`/api/boards/${id}`);

export const createBoard = (data) => axios.post("/api/boards", data);
