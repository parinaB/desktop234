import { useState } from "react";
import "./App.css";

function App() {
  const candidates = [
    {
      id: 1,
      name: "Rahul",
      party: "ABC",
      symbol:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BJP_Logo.svg/120px-BJP_Logo.svg.png"
    },
    {
      id: 2,
      name: "Priya",
      party: "XYZ",
      symbol:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Indian_National_Congress_hand_logo.svg/120px-Indian_National_Congress_hand_logo.svg.png"
    },
    {
      id: 3,
      name: "Aman",
      party: "PQR",
      symbol:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Samajwadi_Party_symbol.svg/120px-Samajwadi_Party_symbol.svg.png"
    }
  ];

  const [votes, setVotes] = useState({
    1: 0,
    2: 0,
    3: 0
  });

  function vote(id) {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [id]: prevVotes[id] + 1
    }));
  }

  return (
    <div className="container">
      <h1>Voting Application</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Party</th>
            <th>Symbol</th>
            <th>Vote</th>
            <th>Count</th>
          </tr>
        </thead>

        <tbody>
          {candidates.map((candidate) => (
            <tr key={candidate.id}>
              <td>{candidate.name}</td>
              <td>{candidate.party}</td>

              <td>
                <img
                  src={candidate.symbol}
                  alt={candidate.name}
                  className="symbol"
                />
              </td>

              <td>
                <button onClick={() => vote(candidate.id)}>
                  Vote
                </button>
              </td>

              <td>{votes[candidate.id]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;