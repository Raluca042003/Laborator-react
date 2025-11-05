import React, { useState, useEffect } from "react";
import "./App.css";

function Square({ value, onClick, isWinner }) {
  return (
    <button
      className={`square ${isWinner ? "winner" : ""}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

export default function App() {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [started, setStarted] = useState(false);
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [score, setScore] = useState({ X: 0, O: 0 });
  const [timer, setTimer] = useState(10);

  const symbols = { X: "🌸", O: "🦋" };

  function handleClick(i) {
    const winnerInfo = calculateWinner(squares);
    if (squares[i] || winnerInfo.winner) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
    setTimer(10);
  }

  function handleRestart() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setTimer(10);
  }

  useEffect(() => {
    if (!started) return;
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          setXIsNext(!xIsNext);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [xIsNext, started]);

  const winnerInfo = calculateWinner(squares);
  const { winner, line } = winnerInfo;

  useEffect(() => {
    if (winner) {
      setScore((prev) => {
        const updated = { ...prev, [winner]: prev[winner] + 1 };
        if (updated[winner] >= 10) {
          alert(`🏆 ${winner === "X" ? player1 : player2} a câștigat runda!`);
          updated.X = 0;
          updated.O = 0;
        }
        return updated;
      });
      setTimeout(() => handleRestart(), 1200);
    }
  }, [winner]);

  let status;
  if (winner) {
    const name = winner === "X" ? player1 : player2;
    status = `🏆 ${name} a câștigat această rundă!`;
  } else if (!squares.includes(null)) {
    status = "🤝 Egalitate!";
  } else {
    const name = xIsNext ? player1 : player2;
    status = `🎮 Rândul: ${name} (${xIsNext ? "🌸" : "🦋"})`;
  }

  if (!started) {
    return (
      <div className="start-screen">
        <h1>Tic Tac Toe 💗</h1>
        <input
          type="text"
          placeholder="Nume jucător 1"
          value={player1}
          onChange={(e) => setPlayer1(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nume jucător 2"
          value={player2}
          onChange={(e) => setPlayer2(e.target.value)}
        />
        <button
          className="start-btn"
          onClick={() => {
            if (player1 && player2) setStarted(true);
            else alert("Introdu ambele nume 💕");
          }}
        >
          Începe jocul 🎀
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="title">Tic Tac Toe 💖</h1>
      <div className="scoreboard">
        <div>
          🌸 {player1 || "Jucător 1"}: <b>{score.X}</b>
        </div>
        <div>
          🦋 {player2 || "Jucător 2"}: <b>{score.O}</b>
        </div>
      </div>
      <div className="timer">⏱️ Timp rămas: {timer}s</div>
      <div className="status">{status}</div>

      <div className="board">
        {squares.map((value, i) => (
          <Square
            key={i}
            value={value ? symbols[value] : ""}
            onClick={() => handleClick(i)}
            isWinner={line?.includes(i)}
          />
        ))}
      </div>

      <button className="restart-btn" onClick={handleRestart}>
        🔄 Resetează tabla
      </button>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}
