import React from "react";

function SubmissionHistory({ history }) {
  if (!Array.isArray(history)) return <p>No submissions</p>;

  return (
    <div>
      <h3>Submission History</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Verdict</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td
                style={{
                  color:
                    item.verdict === "Accepted" ? "green" : "red",
                }}
              >
                {item.verdict}
              </td>
              <td>{item.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SubmissionHistory;