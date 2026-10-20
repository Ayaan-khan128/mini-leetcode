import React, { useState } from "react";

function ResultBox({ result }) {
  const [openTestCase, setOpenTestCase] = useState(null);

  if (!result) return null;

  return (
    <div>
      <h3>
        Verdict:{" "}
        <span
          className={`verdict ${
            result.verdict === "Accepted"
              ? "accepted"
              : result.verdict === "Wrong Answer"
              ? "wrong"
              : "error"
          }`}
        >
          {result.verdict}
        </span>
      </h3>

      <p>
        Passed: {result.passed} / {result.total_test_cases}
      </p>

      <p>⏱️ Time: {result.time} ms</p>

      <p>💾 Memory: {result.memory} KB</p>

      <hr />

      <h3>Test Cases:</h3>

      {result.results?.map((tc, index) => {
        const isOpen = openTestCase === index;

        return (
          <div className="test-case-container" key={index}>

            {/* Test Case Header */}
            <div
              className={`test-case-header ${
                tc.status === "Passed"
                  ? "test-passed"
                  : tc.status === "Failed"
                  ? "test-failed"
                  : "test-error"
              }`}
              onClick={() =>
                setOpenTestCase(isOpen ? null : index)
              }
            >
              <span>
                {isOpen ? "▼" : "▶"} Test Case {tc.test_case}
              </span>

              <span>
                {tc.status === "Passed" ? "✓ Passed" : tc.status}
              </span>
            </div>

            {/* Test Case Details */}
            {isOpen && (
              <div className="test-case-details">

                {tc.input !== undefined && (
                  <>
                    <h4>Input</h4>
                    <pre>{tc.input}</pre>
                  </>
                )}

                {tc.expected !== undefined && (
                  <>
                    <h4>Expected Output</h4>
                    <pre>{tc.expected}</pre>
                  </>
                )}

                {tc.output !== undefined && (
                  <>
                    <h4>Your Output</h4>
                    <pre>{tc.output}</pre>
                  </>
                )}

                {tc.message && (
                  <>
                    <h4>Message</h4>
                    <pre>{tc.message}</pre>
                  </>
                )}

              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ResultBox;