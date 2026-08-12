(function (root, factory) {
  const config = typeof module === 'object' && module.exports
    ? require('./config.js') : root.CAT_GOMOKU_CONFIG;
  const core = typeof module === 'object' && module.exports
    ? require('./core.js') : root.CatGomokuCore;
  const api = factory(config, core);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CatGomokuAI = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Config, Core) {
  'use strict';

  function findImmediateMove(board, legalMoves, color) {
    for (const move of legalMoves) {
      const index = move.row * Config.boardSize + move.column;
      board[index] = color;
      const wins = Core.getWinningLine(board, move.row, move.column, color).length >= 5;
      board[index] = null;
      if (wins) return move;
    }
    return null;
  }

  function getCandidateMoves(board, legalMoves) {
    if (legalMoves.length === Config.boardSize * Config.boardSize) {
      const middle = Math.floor(Config.boardSize / 2);
      return [{ row: middle, column: middle }];
    }
    const nearby = legalMoves.filter((move) => {
      for (let rowOffset = -2; rowOffset <= 2; rowOffset += 1) {
        for (let columnOffset = -2; columnOffset <= 2; columnOffset += 1) {
          if (rowOffset === 0 && columnOffset === 0) continue;
          const row = move.row + rowOffset;
          const column = move.column + columnOffset;
          if (Core.isInsideBoard(row, column)
            && board[row * Config.boardSize + column] !== null) return true;
        }
      }
      return false;
    });
    return nearby.length > 0 ? nearby : legalMoves;
  }

  function randomIndex(length, rng) {
    const value = Number(rng());
    const normalized = Number.isFinite(value) ? Math.max(0, Math.min(0.999999999, value)) : 0;
    return Math.floor(normalized * length);
  }

  const DIRECTIONS = Object.freeze([[0, 1], [1, 0], [1, 1], [1, -1]]);

  function linePatternScore(length, openEnds) {
    if (length >= 5) return 10000000;
    if (length === 4) return openEnds === 2 ? 500000 : openEnds === 1 ? 50000 : 0;
    if (length === 3) return openEnds === 2 ? 8000 : openEnds === 1 ? 800 : 0;
    if (length === 2) return openEnds === 2 ? 300 : openEnds === 1 ? 40 : 0;
    return openEnds === 2 ? 8 : openEnds === 1 ? 2 : 0;
  }

  function scorePlacement(board, move, color) {
    const index = move.row * Config.boardSize + move.column;
    if (board[index] !== null) return -Infinity;
    board[index] = color;
    let score = 0;
    for (const [rowStep, columnStep] of DIRECTIONS) {
      let length = 1;
      let openEnds = 0;
      for (const sign of [-1, 1]) {
        let row = move.row + sign * rowStep;
        let column = move.column + sign * columnStep;
        while (Core.isInsideBoard(row, column)
          && board[row * Config.boardSize + column] === color) {
          length += 1;
          row += sign * rowStep;
          column += sign * columnStep;
        }
        if (Core.isInsideBoard(row, column)
          && board[row * Config.boardSize + column] === null) openEnds += 1;
      }
      score += linePatternScore(length, openEnds);
    }
    board[index] = null;
    return score;
  }

  function scoreMove(board, move, color) {
    const opponent = Core.getOpponentColor(color);
    const center = (Config.boardSize - 1) / 2;
    const centerDistance = Math.abs(move.row - center) + Math.abs(move.column - center);
    return scorePlacement(board, move, color)
      + scorePlacement(board, move, opponent) * 0.92
      + (Config.boardSize * 2 - centerDistance) * 0.01;
  }

  function chooseBestHeuristicMove(board, candidateMoves, color) {
    return rankCandidates(board, candidateMoves, color)[0];
  }

  function rankCandidates(board, candidateMoves, color) {
    return candidateMoves
      .map((move, index) => ({ move, index, score: scoreMove(board, move, color) }))
      .sort((first, second) => second.score - first.score || first.index - second.index)
      .map((entry) => entry.move);
  }

  const SEARCH_CANCELLED = Symbol('search-cancelled');
  const SEARCH_TIMED_OUT = Symbol('search-timed-out');

  function createSearchControl(options) {
    const now = typeof options.now === 'function' ? options.now : Date.now;
    const duration = Number.isFinite(Number(options.deadlineMs))
      ? Math.max(0, Number(options.deadlineMs)) : Config.aiMaxThinkMs;
    return {
      now,
      deadline: now() + duration,
      shouldCancel: typeof options.shouldCancel === 'function'
        ? options.shouldCancel : () => false,
    };
  }

  function checkSearch(control) {
    if (control.shouldCancel()) throw SEARCH_CANCELLED;
    if (control.now() >= control.deadline) throw SEARCH_TIMED_OUT;
  }

  function boardKey(board, color, depth) {
    return `${color}:${depth}:${board.map((cell) => (
      cell === 'black' ? 'b' : cell === 'white' ? 'w' : '-'
    )).join('')}`;
  }

  function evaluateBoard(board, color, candidateMoves) {
    const opponent = Core.getOpponentColor(color);
    let ownBest = 0;
    let opponentBest = 0;
    for (const move of candidateMoves) {
      ownBest = Math.max(ownBest, scorePlacement(board, move, color));
      opponentBest = Math.max(opponentBest, scorePlacement(board, move, opponent));
    }
    return ownBest - opponentBest * 1.05;
  }

  function sortedCandidates(board, color, limit) {
    const state = { board, status: 'playing' };
    return rankCandidates(board, getCandidateMoves(board, Core.getLegalMoves(state)), color)
      .slice(0, limit);
  }

  function alphaBeta(board, turnColor, rootColor, depth, alpha, beta, control, cache, limit) {
    checkSearch(control);
    const key = boardKey(board, turnColor, depth);
    if (cache.has(key)) return cache.get(key);
    const candidates = sortedCandidates(board, turnColor, limit);
    if (depth === 0 || candidates.length === 0) {
      const score = evaluateBoard(board, rootColor, candidates);
      cache.set(key, score);
      return score;
    }
    const maximizing = turnColor === rootColor;
    let best = maximizing ? -Infinity : Infinity;
    for (const move of candidates) {
      checkSearch(control);
      const index = move.row * Config.boardSize + move.column;
      board[index] = turnColor;
      const wins = Core.getWinningLine(board, move.row, move.column, turnColor).length >= 5;
      const score = wins
        ? (turnColor === rootColor ? 100000000 + depth : -100000000 - depth)
        : alphaBeta(
          board, Core.getOpponentColor(turnColor), rootColor, depth - 1,
          alpha, beta, control, cache, limit,
        );
      board[index] = null;
      if (maximizing) {
        best = Math.max(best, score);
        alpha = Math.max(alpha, best);
      } else {
        best = Math.min(best, score);
        beta = Math.min(beta, best);
      }
      if (beta <= alpha) break;
    }
    cache.set(key, best);
    return best;
  }

  function searchRoot(board, color, candidates, depth, control, cache, limit) {
    let bestMove = candidates[0];
    let bestScore = -Infinity;
    for (const move of candidates) {
      checkSearch(control);
      const index = move.row * Config.boardSize + move.column;
      board[index] = color;
      const score = alphaBeta(
        board, Core.getOpponentColor(color), color, depth - 1,
        -Infinity, Infinity, control, cache, limit,
      );
      board[index] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }
    return bestMove;
  }

  function chooseSearchedMove(state, difficulty, candidateMoves, options) {
    const control = createSearchControl(options);
    const board = state.board.slice();
    const color = state.currentTurn;
    const cache = new Map();
    const limit = difficulty === 'master' ? 10 : 8;
    const maxDepth = difficulty === 'master' ? 4 : 2;
    const rankedCandidates = rankCandidates(board, candidateMoves, color);
    let completedBest = rankedCandidates[0];
    try {
      for (let depth = 1; depth <= maxDepth; depth += 1) {
        completedBest = searchRoot(
          board, color, rankedCandidates.slice(0, limit), depth, control, cache, limit,
        );
      }
    } catch (reason) {
      if (reason === SEARCH_CANCELLED) return null;
      if (reason !== SEARCH_TIMED_OUT) throw reason;
    }
    return completedBest;
  }

  function chooseMove(state, difficulty = 'easy', options = {}) {
    const shouldCancel = typeof options.shouldCancel === 'function'
      ? options.shouldCancel : () => false;
    if (shouldCancel()) return null;
    const legalMoves = Core.getLegalMoves(state);
    if (legalMoves.length === 0) return null;
    const winningMove = findImmediateMove(state.board.slice(), legalMoves, state.currentTurn);
    if (winningMove) return winningMove;
    const blockingMove = findImmediateMove(
      state.board.slice(), legalMoves, Core.getOpponentColor(state.currentTurn),
    );
    if (blockingMove) return blockingMove;
    const candidateMoves = getCandidateMoves(state.board, legalMoves);
    if (difficulty === 'novice') {
      const rng = typeof options.rng === 'function' ? options.rng : Math.random;
      return candidateMoves[randomIndex(candidateMoves.length, rng)];
    }
    if (difficulty === 'challenge' || difficulty === 'master') {
      return chooseSearchedMove(state, difficulty, candidateMoves, options);
    }
    return chooseBestHeuristicMove(state.board.slice(), candidateMoves, state.currentTurn);
  }

  return Object.freeze({ chooseMove });
});
