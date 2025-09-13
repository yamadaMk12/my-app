import { useState } from "react";
import "./styles/App.css";

let currentSymbol = Math.random() > 0.5 ? "X" : "O";

function checkWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < lines.length; i++) {
    const currentExp = lines[i]
    if (squares[currentExp[0]] == squares[currentExp[1]] && squares[currentExp[0]] == squares[currentExp[2]] && squares[currentExp[1]] == squares[currentExp[2]]) return squares[currentExp[0]]
  }

  return null
}

function App() {
  return <Board />;
}

function Square({ value, clickHandle }) {
  return (
    <button className="square" onClick={clickHandle}>
      {value}
    </button>
  );
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));

  function handleClick(i) {
    if (checkWinner(squares)) return
    const nextSquares = squares.slice();
    if (!nextSquares[i]) {
      nextSquares[i] = currentSymbol;
      setSquares(nextSquares);
      currentSymbol = currentSymbol === "X" ? "O" : "X"
    }
  }

  function restart() {
    setSquares(Array(9).fill(null));
    currentSymbol = Math.random() > 0.5 ? "X" : "O";
  }

  let status;
  const winner = checkWinner(squares);
  if (!winner && !squares.includes(null)) {
    status = "Draw"
  } else if (!winner) {
    status = "current player: " + currentSymbol
  } else {
    status = "Winner: " + winner
  }
  return (
    <>
      <div className="status">{status}</div>
      <div className="row">
        <Square value={squares[0]} clickHandle={() => handleClick(0)} />
        <Square value={squares[1]} clickHandle={() => handleClick(1)} />
        <Square value={squares[2]} clickHandle={() => handleClick(2)} />
      </div>
      <div className="row">
        <Square value={squares[3]} clickHandle={() => handleClick(3)} />
        <Square value={squares[4]} clickHandle={() => handleClick(4)} />
        <Square value={squares[5]} clickHandle={() => handleClick(5)} />
      </div>
      <div className="row">
        <Square value={squares[6]} clickHandle={() => handleClick(6)} />
        <Square value={squares[7]} clickHandle={() => handleClick(7)} />
        <Square value={squares[8]} clickHandle={() => handleClick(8)} />
      </div>
      <button onClick={restart}>Restart</button>
    </>
  );
}

export default App;
