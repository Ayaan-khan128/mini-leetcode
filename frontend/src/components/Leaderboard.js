import React from "react";

function Leaderboard({ data }) {
  if (!Array.isArray(data)) return <p>No data</p>;

  return (
    <div>
      <h3>🏆 Leaderboard</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Rank</th>
            <th>User</th>
            <th>Solved</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{user.username}</td>
              <td>{user.solved}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Leaderboard;