package com.example.board.board.controller;

import com.example.board.board.dto.BoardRequest;
import com.example.board.board.dto.BoardResponse;
import com.example.board.board.entity.Board;
import com.example.board.board.service.BoardService;
import com.example.board.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/boards")
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;

    @GetMapping
    public List<BoardResponse> list()
    {
        return boardService.list();
    }

    @GetMapping("/{id}")
    public BoardResponse detail(@PathVariable("id") Long id)
    {
        return boardService.detail(id);
    }
    @PostMapping
    public BoardResponse create(@RequestBody BoardRequest req,
                                @AuthenticationPrincipal User user) {

        Board board = boardService.create(req, user);

        return new BoardResponse(
                board.getId(),
                board.getTitle(),
                board.getContent(),
                board.getUser().getEmail()
        );
    }
}
