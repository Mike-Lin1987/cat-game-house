(function (root, factory) {
  const config = typeof module === 'object' && module.exports
    ? require('./config.js') : root.CAT_GOMOKU_CONFIG;
  const api = factory(config);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CatGomokuCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Config) {
  'use strict';

  function getOpponentColor(color) {
    return color === 'white' ? 'black' : 'white';
  }

  function cloneMove(move) {
    return move ? { row: move.row, column: move.column, color: move.color } : null;
  }

  function cloneCell(cell) {
    return cell ? { row: cell.row, column: cell.column } : null;
  }

  function cloneState(state) {
    return {
      ...state,
      board: state.board.slice(),
      preview: cloneCell(state.preview),
      moves: state.moves.map(cloneMove),
      winningLine: state.winningLine.map(cloneCell),
      lastMove: cloneMove(state.lastMove),
    };
  }

  function isInsideBoard(row, column) {
    return Number.isInteger(row) && Number.isInteger(column)
      && row >= 0 && column >= 0
      && row < Config.boardSize && column < Config.boardSize;
  }

  function cellIndex(row, column) {
    return row * Config.boardSize + column;
  }

  function isLegalMove(state, row, column) {
    return Boolean(state) && state.status === 'playing'
      && isInsideBoard(row, column) && state.board[cellIndex(row, column)] === null;
  }

  function getLegalMoves(state) {
    if (!state || state.status !== 'playing') return [];
    const moves = [];
    for (let row = 0; row < Config.boardSize; row += 1) {
      for (let column = 0; column < Config.boardSize; column += 1) {
        if (state.board[cellIndex(row, column)] === null) moves.push({ row, column });
      }
    }
    return moves;
  }

  const WIN_DIRECTIONS = Object.freeze([[0, 1], [1, 0], [1, 1], [1, -1]]);

  function getWinningLine(board, row, column, color) {
    if (!isInsideBoard(row, column) || !['black', 'white'].includes(color)
      || board[cellIndex(row, column)] !== color) return [];
    let winningLine = [];
    for (const [rowStep, columnStep] of WIN_DIRECTIONS) {
      const before = [];
      let nextRow = row - rowStep;
      let nextColumn = column - columnStep;
      while (isInsideBoard(nextRow, nextColumn)
        && board[cellIndex(nextRow, nextColumn)] === color) {
        before.push({ row: nextRow, column: nextColumn });
        nextRow -= rowStep;
        nextColumn -= columnStep;
      }
      const after = [];
      nextRow = row + rowStep;
      nextColumn = column + columnStep;
      while (isInsideBoard(nextRow, nextColumn)
        && board[cellIndex(nextRow, nextColumn)] === color) {
        after.push({ row: nextRow, column: nextColumn });
        nextRow += rowStep;
        nextColumn += columnStep;
      }
      const line = [...before.reverse(), { row, column }, ...after];
      if (line.length >= 5 && line.length > winningLine.length) winningLine = line;
    }
    return winningLine;
  }

  function createInitialState(options = {}) {
    const playerColor = options.playerColor === 'white' ? 'white' : 'black';
    return {
      size: Config.boardSize,
      board: Array(Config.boardSize * Config.boardSize).fill(null),
      currentTurn: 'black',
      playerColor,
      aiColor: getOpponentColor(playerColor),
      preview: null,
      moves: [],
      status: 'playing',
      winner: null,
      winningLine: [],
      lastMove: null,
    };
  }

  function setPreview(state, row, column) {
    const next = cloneState(state);
    next.preview = isLegalMove(state, row, column) ? { row, column } : null;
    return next;
  }

  function clearPreview(state) {
    const next = cloneState(state);
    next.preview = null;
    return next;
  }

  function placeMove(state, row, column, color = state.currentTurn) {
    if (color !== state.currentTurn || !isLegalMove(state, row, column)) return cloneState(state);
    const next = cloneState(state);
    const move = { row, column, color };
    next.board[cellIndex(row, column)] = color;
    next.moves.push(move);
    next.lastMove = cloneMove(move);
    next.currentTurn = getOpponentColor(color);
    next.preview = null;
    next.winningLine = getWinningLine(next.board, row, column, color);
    if (next.winningLine.length >= 5) {
      next.status = 'won';
      next.winner = color;
    } else if (next.moves.length === Config.boardSize * Config.boardSize) {
      next.status = 'draw';
      next.winner = null;
    }
    return next;
  }

  function confirmPreview(state) {
    if (!state.preview) return cloneState(state);
    return placeMove(state, state.preview.row, state.preview.column);
  }

  function serializeSession(state) {
    return {
      size: Config.boardSize,
      board: state.board.slice(),
      currentTurn: state.currentTurn,
      playerColor: state.playerColor,
      aiColor: state.aiColor,
      moves: state.moves.map(cloneMove),
      status: state.status,
      winner: state.winner,
      winningLine: state.winningLine.map(cloneCell),
      lastMove: cloneMove(state.lastMove),
    };
  }

  function isSameMove(first, second) {
    return (!first && !second) || (Boolean(first) && Boolean(second)
      && first.row === second.row && first.column === second.column && first.color === second.color);
  }

  function isSameCellList(first, second) {
    return Array.isArray(first) && Array.isArray(second) && first.length === second.length
      && first.every((cell, index) => cell && second[index]
        && cell.row === second[index].row && cell.column === second[index].column);
  }

  function deserializeSession(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)
      || data.size !== Config.boardSize
      || !Array.isArray(data.board) || data.board.length !== Config.boardSize ** 2
      || data.board.some((cell) => ![null, 'black', 'white'].includes(cell))
      || !Array.isArray(data.moves) || data.moves.length > Config.boardSize ** 2
      || !['black', 'white'].includes(data.playerColor)
      || data.aiColor !== getOpponentColor(data.playerColor)) return null;
    let restored = createInitialState({ playerColor: data.playerColor });
    for (const move of data.moves) {
      if (!move || move.color !== restored.currentTurn
        || !isInsideBoard(move.row, move.column)
        || !isLegalMove(restored, move.row, move.column)) return null;
      restored = placeMove(restored, move.row, move.column, move.color);
    }
    if (restored.board.some((cell, index) => cell !== data.board[index])
      || restored.currentTurn !== data.currentTurn
      || restored.status !== data.status
      || restored.winner !== data.winner
      || !isSameCellList(restored.winningLine, data.winningLine)
      || !isSameMove(restored.lastMove, data.lastMove)) return null;
    return restored;
  }

  return Object.freeze({
    createInitialState,
    cloneState,
    getOpponentColor,
    isInsideBoard,
    isLegalMove,
    getLegalMoves,
    getWinningLine,
    setPreview,
    clearPreview,
    placeMove,
    confirmPreview,
    serializeSession,
    deserializeSession,
  });
});
