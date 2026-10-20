from flask import Flask, request, jsonify
from executor.runner import run_code
from databases.models import get_db_connection
import pymysql
from flask_cors import CORS
from flask import request, jsonify
from flask_bcrypt import Bcrypt
import jwt
import datetime
import os
from dotenv import load_dotenv
from pathlib import Path
app = Flask(__name__)
CORS(app)
bcrypt = Bcrypt(app)

PROJECT_ROOT = Path(__file__).resolve().parent.parent
load_dotenv(PROJECT_ROOT / ".env")

SECRET_KEY = os.getenv("SECRET_KEY")

if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY is missing from .env")


@app.route("/")
def home():
    return "Server is running"

def get_user_from_token(req):
    token = req.headers.get("Authorization")


    if not token:
        return None

    if token.startswith("Bearer "):
        token = token.split(" ")[1]

    try:
        data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])

        return data.get("user_id")
    except Exception as e:

        return None

@app.route("/submit", methods=["POST"])
def submit():

    data = request.json

    code = data.get("code")
    problem_id = data.get("problem_id")
    language = data.get("language", "cpp")

    # ================= AUTH =================
    user_id = get_user_from_token(request)

    if not user_id:
        return jsonify({"error": "Unauthorized"}), 401

    conn = get_db_connection()
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    # ================= FETCH TEST CASES =================
    cursor.execute(
        """
        SELECT input, expected_output
        FROM test_cases
        WHERE problem_id=%s
        """,
        (problem_id,)
    )

    test_cases = cursor.fetchall()

    if not test_cases:
        return jsonify({"error": "No test cases found"}), 400

    verdict = "Accepted"
    results = []

    total_time = 0
    max_memory = 0

    # ================= RUN TEST CASES =================
    for i, tc in enumerate(test_cases):

        result = run_code(
            code,
            tc["input"],
            language
        )

        # ================= TIME + MEMORY =================
        current_time = result.get("time", 0)
        current_memory = result.get("memory", 0)

        total_time += current_time
        max_memory = max(max_memory, current_memory)

        # ================= TLE =================
        if result["status"] == "TLE":

            verdict = "Time Limit Exceeded"

            results.append({
                "test_case": i + 1,
                "status": "TLE"
            })

            break

        # ================= COMPILATION / RUNTIME =================
        if result["status"] != "Success":

            error_msg = result.get("error", "")

            if "error" in error_msg.lower():
                verdict = "Compilation Error"
            else:
                verdict = "Runtime Error"

            results.append({
                "test_case": i + 1,
                "status": verdict,
                "message": error_msg
            })

            break

        # ================= COMPARE OUTPUT =================
        user_output = result["output"].strip().replace("\r", "")
        expected_output = tc["expected_output"].strip().replace("\r", "")

        # ✅ PASSED
        if user_output == expected_output:

         results.append({
        "test_case": i + 1,
        "status": "Passed",
        "input": tc["input"],
        "expected": expected_output,
        "output": user_output
    })
        # ❌ WRONG ANSWER
        else:

            verdict = "Wrong Answer"

            results.append({
                "test_case": i + 1,
                "status": "Failed",
                "input": tc["input"],
                "expected": expected_output,
                "output": user_output
            })

            break

    # ================= SAVE SUBMISSION =================
    cursor.execute(
        """
        INSERT INTO submissions
        (problem_id, code, verdict, user_id, language)
        VALUES (%s, %s, %s, %s, %s)
        """,
        (
            problem_id,
            code,
            verdict,
            user_id,
            language
        )
    )

    conn.commit()

    cursor.close()
    conn.close()

    # ================= RESPONSE =================
    return jsonify({

        "verdict": verdict,

        "results": results,

        "total_test_cases": len(test_cases),

        "passed": sum(
            1 for r in results
            if r["status"] == "Passed"
        ),

        "time": round(total_time, 2),

        "memory": round(max_memory, 2)

    })
@app.route("/submissions", methods=["GET"])
def get_submissions():
    try:
        # 🔐 get logged-in user
        user_id = get_user_from_token(request)

        if not user_id:
            return jsonify({"error": "Unauthorized"}), 401

        conn = get_db_connection()
        cursor = conn.cursor(pymysql.cursors.DictCursor)

        # ✅ fetch ONLY this user's submissions
        cursor.execute(
            "SELECT * FROM submissions WHERE user_id=%s ORDER BY created_at DESC",
            (user_id,)
        )

        data = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)})

@app.route("/leaderboard", methods=["GET"])
def leaderboard():
    conn = get_db_connection()
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    cursor.execute("""

     SELECT
        users.username,
        COUNT(*) AS total_submissions,
        SUM(CASE WHEN verdict='Accepted' THEN 1 ELSE 0 END) AS solved
      FROM submissions
      JOIN users ON submissions.user_id = users.id
      GROUP BY user_id
      ORDER BY solved DESC
""")

    data = cursor.fetchall()

    # 🔥 Add accuracy %
    for row in data:
        total = row["total_submissions"]
        solved = row["solved"]
        row["accuracy"] = round((solved / total) * 100, 2) if total > 0 else 0

    cursor.close()
    conn.close()

    return jsonify(data)


@app.route("/problems", methods=["GET"])
def get_problems():
    conn = get_db_connection()
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    # Get all problems
    cursor.execute("SELECT * FROM problems")
    problems = cursor.fetchall()

    # Get test cases for every problem
    for problem in problems:
        cursor.execute(
            """
            SELECT input, expected_output
            FROM test_cases
            WHERE problem_id=%s
            ORDER BY id
            """,
            (problem["id"],)
        )

        problem["test_cases"] = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(problems)

@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    hashed_pw = bcrypt.generate_password_hash(password).decode("utf-8")

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO users (username, password) VALUES (%s, %s)",
            (username, hashed_pw)
        )
        conn.commit()
    except:
        return jsonify({"error": "User already exists"})

    cursor.close()
    conn.close()

    return jsonify({"message": "User created"})

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    conn = get_db_connection()
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    cursor.execute("SELECT * FROM users WHERE username=%s", (username,))
    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if user and bcrypt.check_password_hash(user["password"], password):
        token = jwt.encode({
            "user_id": user["id"],
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=8)
        }, SECRET_KEY, algorithm="HS256")

        return jsonify({"token": token})

    return jsonify({"error": "Invalid credentials"})
if __name__ == "__main__":
    app.run(debug=True)