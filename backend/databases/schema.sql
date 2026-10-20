

CREATE DATABASE IF NOT EXISTS mini_leetcode;
USE mini_leetcode;

CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS problems (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100),
    description TEXT,
    difficulty VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS test_cases (
    id INT PRIMARY KEY AUTO_INCREMENT,
    problem_id INT,
    input TEXT,
    expected_output TEXT,
    FOREIGN KEY (problem_id) REFERENCES problems(id)
);

CREATE TABLE IF NOT EXISTS submissions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    problem_id INT,
    code TEXT,
    verdict VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INT,
    language VARCHAR(20),
    time_taken FLOAT DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (problem_id) REFERENCES problems(id)
);

-- Add a sample problem only if it does not already exist.
INSERT INTO problems (title, description, difficulty)
SELECT 'Add Two Numbers',
       'Read two integers and print their sum.',
       'Easy'
WHERE NOT EXISTS (
    SELECT 1
    FROM problems
    WHERE title = 'Add Two Numbers'
);

-- Add sample test cases only when the matching case is absent.
INSERT INTO test_cases (problem_id, input, expected_output)
SELECT p.id, sample.input, sample.expected_output
FROM problems p
CROSS JOIN (
    SELECT '2 3' AS input, '5' AS expected_output
    UNION ALL SELECT '10 20', '30'
    UNION ALL SELECT '7 8', '15'
) AS sample
WHERE p.title = 'Add Two Numbers'
AND NOT EXISTS (
    SELECT 1
    FROM test_cases tc
    WHERE tc.problem_id = p.id
      AND tc.input = sample.input
      AND tc.expected_output = sample.expected_output
);
