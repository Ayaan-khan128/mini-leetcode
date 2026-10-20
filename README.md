# Mini LeetCode — Online Coding Platform

A full-stack coding practice platform built with **React, Flask, and MySQL**. Users can create accounts, solve programming problems, submit solutions, review their submission history, and explore a leaderboard.

## Features

- **User authentication:** Registration and login using JWT-based authentication.
- **Problem solving:** Browse programming problems and view their descriptions and test cases.
- **Code execution:** Submit C++ and Python solutions through the Flask backend.
- **Submission verdicts:** View execution results and solution verdicts.
- **Submission history:** Review previous attempts.
- **Leaderboard:** Compare coding activity with other users.
- **Relational database:** Store user accounts, problems, test cases, and submissions in MySQL.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS |
| Backend | Python, Flask, Flask-CORS |
| Database | MySQL, PyMySQL |
| Authentication | JWT, Flask-Bcrypt |
| Code execution | C++ compiler, Python subprocess execution |
| Configuration | Environment variables, python-dotenv |
| Version control | Git, GitHub |

## Architecture

```text
React Frontend
      |
      | HTTP requests / JSON
      v
Flask REST API
      |
      +---- Authentication and authorization
      |
      +---- Problem and submission management
      |
      +---- Code execution runner
      |
      v
    MySQL
```

## Project Structure

```text
mini-leetcode/
├── backend/
│   ├── app.py
│   ├── databases/
│   │   ├── models.py
│   │   └── schema.sql
│   ├── executor/
│   │   ├── runner.py
│   │   └── run.cpp
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## Run Locally

### Prerequisites

- Python 3
- Node.js and npm
- MySQL Server
- A C++ compiler such as `g++` for C++ submissions

### 1. Clone the repository

```bash
git clone https://github.com/Ayaan-khan128/mini-leetcode.git
cd mini-leetcode
```

### 2. Configure environment variables

Copy `.env.example` to `.env` in the project root and replace the placeholder values with your local configuration.

Never commit your real `.env` file or expose your database password or JWT secret.

### 3. Set up the database

Start MySQL and run the schema script against your local MySQL server:

```bash
mysql -u root -p < backend/databases/schema.sql
```

Use the database username and password configured in your `.env` file. The schema creates the required tables and inserts a sample problem.

### 4. Install backend dependencies

```bash
python -m venv backend/venv
```

Activate the environment on Windows:

```powershell
.\backend\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the Flask backend from the project root:

```bash
python backend/app.py
```

### 5. Install and start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The React development server typically opens at `http://localhost:3000`. Use the backend address configured by the frontend API service.

## Security Notice

**This project is intended for local development and demonstration.**

The code execution runner launches submitted programs on the host system. A timeout alone does not provide adequate isolation. Do not expose the runner to untrusted users or deploy it as a public coding service without implementing a proper sandbox, resource limits, filesystem and network restrictions, and process isolation.

Use local development credentials and keep secrets out of version control.

## Future Improvements

- Isolated execution using containers or another secure sandbox.
- CPU, memory, process, and execution-time limits.
- More comprehensive automated backend and frontend tests.
- Improved problem filtering and user progress tracking.
- Deployment with secure configuration and monitoring.

## Author

**Ayaan Saeed Khan**

- GitHub: [Ayaan-khan128](https://github.com/Ayaan-khan128)
