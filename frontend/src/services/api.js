const BASE_URL = "http://127.0.0.1:5000";

export const submitCode = async (code, problem_id,language) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ code, problem_id,language }),
  });

  // 🔥 HANDLE EXPIRED TOKEN
  if (res.status === 401) {
    alert("Session expired. Please login again.");
    localStorage.removeItem("token");
    window.location.reload(); // or redirect to login page
    return;
  }

  return res.json();
};

export const getSubmissions = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/submissions`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  return res.json();
};
export const getProblems = async () => {
  const res = await fetch("http://127.0.0.1:5000/problems");
  return res.json();
};
export const getLeaderboard = async () => {
  const res = await fetch("http://127.0.0.1:5000/leaderboard");
  return res.json();
};
export const signup = async (username, password) => {
  const res = await fetch("http://127.0.0.1:5000/signup", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const login = async (username, password) => {
  const res = await fetch("http://127.0.0.1:5000/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};
