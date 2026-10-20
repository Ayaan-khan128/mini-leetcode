import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProblems } from "../services/api";
import "./ProblemsPage.css";

const difficultyOrder = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

function ProblemsPage() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProblems = async () => {
      try {
        const data = await getProblems();

        const sorted = [...data].sort((a, b) => {
          const difficultyDifference =
            difficultyOrder[a.difficulty] -
            difficultyOrder[b.difficulty];

          return difficultyDifference || a.id - b.id;
        });

        setProblems(sorted);
      } catch (err) {
        setError("Could not load problems. Check your Flask server.");
      } finally {
        setLoading(false);
      }
    };

    loadProblems();
  }, []);

  const difficulties = ["Easy", "Medium", "Hard"];

  if (loading) return <p className="problems-message">Loading problems...</p>;

  if (error) return <p className="problems-message">{error}</p>;

  return (
    <div className="problems-page">
      <header className="problems-header">
        <h1>🚀 Mini LeetCode</h1>
        <p>Practice coding. Improve your problem-solving skills.</p>
      </header>

      <main className="problems-container">
        <h2>Problem Set</h2>
        <p className="problem-count">
          {problems.length} problems available
        </p>

        {difficulties.map((difficulty) => {
          const filtered = problems.filter(
            (p) => p.difficulty === difficulty
          );

          if (filtered.length === 0) return null;

          return (
            <section key={difficulty} className="difficulty-section">
              <h3 className={`difficulty-title ${difficulty.toLowerCase()}`}>
                {difficulty}
                <span>{filtered.length} problems</span>
              </h3>

              <div className="problem-table">
                {filtered.map((problem, index) => (
                  <Link
                    to={`/problems/${problem.id}`}
                    className="problem-row"
                    key={problem.id}
                  >
                    <span className="problem-number">
                      {index + 1}.
                    </span>

                    <span className="problem-name">
                      {problem.title}
                    </span>

                    <span
                      className={`problem-difficulty ${
                        difficulty.toLowerCase()
                      }`}
                    >
                      {problem.difficulty}
                    </span>

                    <span className="problem-arrow">›</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}

export default ProblemsPage;