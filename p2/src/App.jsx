import { useState } from "react";

function App() {
  const candidates = [
    {
      id: 1,
      name: "Rahul",
      party: "ABC",
      symbol: "/lotus.png"
    },
    {
      id: 2,
      name: "Priya",
      party: "XYZ",
      symbol: "/cycle.png"
    },
    {
      id: 3,
      name: "Aman",
      party: "PQR",
      symbol: "/hand.png"
    }
  ];

  const [votes, setVotes] = useState({
    1: 0,
    2: 0,
    3: 0
  });

  function vote(id) {
    setVotes(prevVotes => ({
      ...prevVotes,
      [id]: prevVotes[id] + 1
    }));
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/flag.jpg')",
        backgroundSize: "cover",
        padding: "20px"
      }}
    >
      <h1>Voting Application</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          backgroundColor: "white"
        }}
      >
        <tr>
          <th>Name</th>
          <th>Party</th>
          <th>Symbol</th>
          <th>Vote</th>
          <th>Count</th>
        </tr>

        {candidates.map(candidate => (
          <tr key={candidate.id}>
            <td>{candidate.name}</td>
            <td>{candidate.party}</td>
            <td>
              <img
                src={candidate.symbol}
                width="50"
                height="50"
                style={{ objectFit: "contain" }}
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
      </table>
    </div>
  );
}

export default App;