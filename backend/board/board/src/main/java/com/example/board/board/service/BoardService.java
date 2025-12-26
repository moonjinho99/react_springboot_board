package com.example.board.board.service;

import com.example.board.board.dto.BoardRequest;
import com.example.board.board.dto.BoardResponse;
import com.example.board.board.entity.Board;
import com.example.board.board.repository.BoardRepository;
import com.example.board.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BoardService {
    private final BoardRepository boardRepository;

    public List<BoardResponse> list(){

        List<BoardResponse> list = new ArrayList<>();
        for(Board board : boardRepository.findAll())
        {
            BoardResponse res = new BoardResponse(board.getId(), board.getTitle(),board.getContent(),board.getUser().getEmail());
            list.add(res);
        }

        return list;
    }

    public BoardResponse detail(long id){
        Board board = boardRepository.getById(id);

        return new BoardResponse(board.getId(), board.getTitle(),board.getContent(),board.getUser().getEmail());
    }

    public Board create(BoardRequest req, User user) {
        Board board = new Board();
        board.setTitle(req.getTitle());
        board.setContent(req.getContent());
        board.setUser(user);
        return boardRepository.save(board);
    }
}
