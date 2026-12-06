-- CampusConnect Database Schema
-- Jordan Rashawn Flowers
-- CSCI 4221 Software Engineering
-- Professor Hu
-- Group 7 - Project 4 - Sprint 4
-- Proposed PostgreSQL database architecture

BEGIN;

-- 1. Student Accounts

CREATE TABLE IF NOT EXISTS users (
    user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 2. Academic Courses

CREATE TABLE IF NOT EXISTS courses (
    course_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    course_code VARCHAR(30) NOT NULL,
    course_name VARCHAR(150) NOT NULL,
    credit_hours NUMERIC(4,1) NOT NULL CHECK (credit_hours > 0),
    semester VARCHAR(30) NOT NULL,
    academic_year INTEGER NOT NULL,
    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- 3. Assignment Management

CREATE TABLE IF NOT EXISTS assignments (
    assignment_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    due_date TIMESTAMPTZ NOT NULL,
    priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
    status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CHECK (priority IN ('Low', 'Medium', 'High')),
    CHECK (status IN ('Pending', 'In Progress', 'Completed')),
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE CASCADE
);

-- 4. Course Scheduling

CREATE TABLE IF NOT EXISTS schedules (
    schedule_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_id BIGINT NOT NULL,
    day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    location VARCHAR(150),
    CHECK (end_time > start_time),
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE CASCADE
);

-- 5. Academic Grades

CREATE TABLE IF NOT EXISTS grades (
    grade_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_id BIGINT UNIQUE NOT NULL,
    letter_grade VARCHAR(5) NOT NULL,
    grade_points NUMERIC(3,2) NOT NULL,
    recorded_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CHECK (grade_points BETWEEN 0 AND 4),
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE CASCADE
);

-- 6. Graduation Requirements

CREATE TABLE IF NOT EXISTS graduation_requirements (
    requirement_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL,
    requirement_name VARCHAR(150) NOT NULL,
    required_credits NUMERIC(5,1) NOT NULL,
    completed_credits NUMERIC(5,1) NOT NULL DEFAULT 0,
    CHECK (required_credits >= 0),
    CHECK (completed_credits >= 0),
    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- Database Indexes

CREATE INDEX IF NOT EXISTS idx_courses_user
    ON courses(user_id);

CREATE INDEX IF NOT EXISTS idx_assignments_course
    ON assignments(course_id);

CREATE INDEX IF NOT EXISTS idx_assignments_due_date
    ON assignments(due_date);

CREATE INDEX IF NOT EXISTS idx_schedules_course
    ON schedules(course_id);

CREATE INDEX IF NOT EXISTS idx_graduation_user
    ON graduation_requirements(user_id);

-- GPA Summary View
-- Uses a standard credit-weighted 4.0 scale.
-- Institution-specific exclusions require future implementation.

CREATE OR REPLACE VIEW student_gpa_summary AS
SELECT
    c.user_id,
    SUM(c.credit_hours) AS total_gpa_credits,
    SUM(c.credit_hours * g.grade_points) AS total_quality_points,
    ROUND(
        SUM(c.credit_hours * g.grade_points)
        / NULLIF(SUM(c.credit_hours), 0),
        2
    ) AS cumulative_gpa
FROM courses c
JOIN grades g ON c.course_id = g.course_id
GROUP BY c.user_id;

-- Graduation Progress View

CREATE OR REPLACE VIEW student_graduation_progress AS
SELECT
    user_id,
    SUM(required_credits) AS total_required_credits,
    SUM(completed_credits) AS total_completed_credits,
    SUM(GREATEST(required_credits - completed_credits, 0))
        AS remaining_credits,
    ROUND(
        SUM(LEAST(completed_credits, required_credits)) * 100.0
        / NULLIF(SUM(required_credits), 0),
        2
    ) AS completion_percentage
FROM graduation_requirements
GROUP BY user_id;

COMMIT;

-- End of proposed CampusConnect database schema.
-- PostgreSQL execution and integration testing remain pending.
