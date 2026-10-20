# Mini LeetCode

A full-stack online coding practice platform built with React and Flask. Users can register, log in, solve coding problems in an editor, submit solutions, view submission history, and explore a leaderboard.

## Features

- User registration and login with JWT-based authentication
- Protected frontend routes
- Monaco code editor
- C++ and Python submission support
- Automated test-case execution and verdicts
- Submission history and leaderboard
- MySQL database integration

## Tech Stack

**Frontend:** React, React Router, Monaco Editor

**Backend:** Python, Flask, PyMySQL, Flask-Bcrypt, Flask-CORS, PyJWT

**Database:** MySQL

**Code execution:** C++ compiler (`g++`) and Python interpreter

## Project Structure

- `frontend/` — React application
- `backend/` — Flask API, database access, and code runner
- `backend/databases/schema.sql` — database schema
- `backend/requirements.txt` — Python dependencies
- `.env.example` — example environment configuration

## Setup

### 1. Configure environment variables

Create a local `.env` file using `.env.example` as a reference. Fill in your own local values. Do not commit `.env` or real credentials.

Check `backend/app.py` and `backend/databases/models.py` for the expected configuration.

### 2. Install backend dependencies

From the project root:

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
```

Configure MySQL and initialize the database using `backend/databases/schema.sql`. Make sure your database name and credentials match your local `.env`.

### 3. Start the backend

```powershell
cd backend
python app.py
```

### 4. Install and start the frontend

Open another terminal at the project root:

```powershell
cd frontend
npm install
npm start
```

Use the local frontend URL printed by the development server.

## Security Notice

This is a learning and portfolio project. The code runner executes submitted C++ and Python programs on the host machine. A timeout alone is not a security sandbox. Do not expose the runner to untrusted users or deploy it publicly until code execution is isolated with appropriate operating-system/container restrictions, resource limits, and network/filesystem controls.

Use local development credentials only. Review environment variables and configuration before deployment.

## Current Limitations

- Execution time and memory figures are approximate.
- Runtime behavior can vary by operating system.
- The code execution service needs additional isolation before production use.

## License

Add a license before redistributing this project.
