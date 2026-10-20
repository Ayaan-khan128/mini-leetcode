import React, { useState, useEffect } from "react";
import "./App.css";
import { useParams } from "react-router-dom";
import CodeEditor from "./components/CodeEditor";
import ResultBox from "./components/ResultBox";
import SubmissionHistory from "./components/SubmissionHistory";
import Leaderboard from "./components/Leaderboard";

import {
  submitCode,
  getSubmissions,
  getProblems,
  getLeaderboard,
} from "./services/api";

import { getUser } from "./utils/auth";

function App() {
  const user = getUser();
const { id } = useParams();
const problemId = Number(id);
const starterCodes = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}`,
  python: `a, b = map(int, input().split())
print(a + b)`
};
const [language, setLanguage] = useState("cpp");
  const [codes, setCodes] = useState({
  cpp: starterCodes.cpp,
  python: starterCodes.python,
});

const code = codes[language];

const setCode = (newCode) => {
  setCodes((prev) => ({
    ...prev,
    [language]: newCode,
  }));
};

  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [problems, setProblems] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  const [selectedProblem, setSelectedProblem] = useState(1);
  const [currentProblem, setCurrentProblem] = useState(null);


  const [activeTab, setActiveTab] = useState("result"); // ✅ FIXED
  const [loading, setLoading] = useState(false);
  // 🔥 Load problems on start
  useEffect(() => {
  const loadProblems = async () => {
    try {
      const data = await getProblems();
      setProblems(data);

      const selected = data.find(
        (p) => p.id === problemId
      );

      if (selected) {
        setSelectedProblem(selected.id);
        setCurrentProblem(selected);
      } else {
        setCurrentProblem(null);
      }
    } catch (err) {
      console.error("Could not load problems:", err);
    }
  };

  loadProblems();
}, [problemId]);

  // 🔥 Submit code
  const handleSubmit = async () => {
  try {
    setLoading(true);          // ✅ start loading
    setResult("");

    const data = await submitCode(code, selectedProblem, language);

    setResult(data);
    setActiveTab("result");
  } catch (err) {
    setResult("Error: " + err.message);
  } finally {
    setLoading(false);         // ✅ stop loading
  }
};

  // 🔥 Load submission history
  const loadHistory = async () => {
    try {
      const data = await getSubmissions();
      setHistory(Array.isArray(data) ? data : []); // ✅ FIXED
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Load leaderboard
  const loadLeaderboard = async () => {
    try {
      const data = await getLeaderboard();
      setLeaderboard(Array.isArray(data) ? data : []); // ✅ FIXED
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {/* 🔥 HEADER */}
      <div className="header">
        <h2>🚀 Mini LeetCode</h2>

        <div>
          <span>👤 {user?.user_id}</span>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="container">

        {/* 🔽 Problem Dropdown */}
        <select
          value={selectedProblem}
          onChange={(e) => {
            const id = parseInt(e.target.value);
            setSelectedProblem(id);

            const prob = problems.find((p) => p.id === id);
            setCurrentProblem(prob);
          }}
        >
          {problems.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>

        {/* 🔥 MAIN LAYOUT */}
        <div className="main-layout">

          {/* LEFT PANEL */}
          {/* LEFT PANEL */}
<div className="left-panel">
  {currentProblem ? (
    <>
      <h3>
        {currentProblem.title}{" "}
        <span
          style={{
            color:
              currentProblem.difficulty === "Easy"
                ? "green"
                : currentProblem.difficulty === "Medium"
                ? "orange"
                : "red",
          }}
        >
          ({currentProblem.difficulty})
        </span>
      </h3>

      {/* Problem Description */}
      <p>{currentProblem.description}</p>

      {/* Examples */}
      <h4>Examples</h4>

      {currentProblem.test_cases &&
        currentProblem.test_cases.map((tc, index) => (
          <div className="example-box" key={index}>
            <strong>Example {index + 1}</strong>

            <p>
              <strong>Input:</strong>
            </p>

            <pre>{tc.input}</pre>

            <p>
              <strong>Output:</strong>
            </p>

            <pre>{tc.expected_output}</pre>
          </div>
        ))}
    </>
  ) : (
    <p>Loading problem...</p>
  )}
</div>

          {/* RIGHT PANEL */}
          <div className="right-panel">
            <CodeEditor code={code} setCode={setCode} />

            <br />

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="cpp">C++</option>
              <option value="python">Python</option>
            </select>

            <br /><br />

            {/* BUTTONS */}
            <div className="button-group">
              <button onClick={handleSubmit} disabled={loading}>
  {loading ? "Running..." : "Run Code"}
</button>

              <button
                onClick={() => {
                  setActiveTab("submissions");
                  loadHistory();
                }}
              >
                Submissions
              </button>

              <button
                onClick={() => {
                  setActiveTab("leaderboard");
                  loadLeaderboard();
                }}
              >
                Leaderboard
              </button>
            </div>
          </div>
        </div>
        {loading && <div className="loader"></div>}
        {/* 🔥 TABS */}
        <div className="tabs">
          <button onClick={() => setActiveTab("result")}>Result</button>

          <button
            onClick={() => {
              setActiveTab("submissions");
              loadHistory();
            }}
          >
            Submissions
          </button>

          <button
            onClick={() => {
              setActiveTab("leaderboard");
              loadLeaderboard();
            }}
          >
            Leaderboard
          </button>
        </div>

        {/* 🔥 CONTENT */}
        <div className="card">
          {activeTab === "result" && <ResultBox result={result} />}

          {activeTab === "submissions" && (
            <SubmissionHistory history={history} />
          )}

          {activeTab === "leaderboard" && (
            <Leaderboard data={leaderboard} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;