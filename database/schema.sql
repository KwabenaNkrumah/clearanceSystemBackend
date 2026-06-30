-- ============================
-- ENUM TYPES
-- ============================

CREATE TYPE user_role AS ENUM ('STUDENT', 'OFFICER', 'ADMIN');

CREATE TYPE clearance_status AS ENUM (
    'PENDING',
    'APPROVED',
    'REJECTED'
);

-- ============================
-- USERS
-- ============================

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    created_at DATE DEFAULT CURRENT_TIMESTAMP
);

-- ============================
-- DEPARTMENTS
-- ============================

CREATE TABLE departments (
    department_id SERIAL PRIMARY KEY,
    department_name VARCHAR(100) UNIQUE NOT NULL,
    faculty VARCHAR(100)
);

-- ============================
-- OFFICES
-- ============================

CREATE TABLE offices (
    office_id SERIAL PRIMARY KEY,
    office_name VARCHAR(100) UNIQUE NOT NULL
);

-- ============================
-- STUDENTS
-- ============================

CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL,

    index_number VARCHAR(30) UNIQUE NOT NULL,

    programme VARCHAR(100) NOT NULL,
    level VARCHAR(20) NOT NULL,

    graduation_year INTEGER,

    department_id INTEGER NOT NULL,

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
);

-- ============================
-- OFFICERS
-- ============================

CREATE TABLE officers (
    officer_id SERIAL PRIMARY KEY,

    user_id INTEGER UNIQUE NOT NULL,

    office_id INTEGER NOT NULL,

    department_id INTEGER,

    email VARCHAR(120) UNIQUE NOT NULL,

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    FOREIGN KEY (office_id)
        REFERENCES offices(office_id),

    FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
);

-- ============================
-- CLEARANCE REQUESTS
-- ============================

CREATE TABLE clearance_requests (

    request_id SERIAL PRIMARY KEY,

    student_id INTEGER NOT NULL,

    date_submitted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    overall_status clearance_status
    DEFAULT 'PENDING',

    remarks TEXT,

    FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE
);

-- ============================
-- CLEARANCE REVIEWS
-- ============================

CREATE TABLE clearance_reviews (

    review_id SERIAL PRIMARY KEY,

    request_id INTEGER NOT NULL,

    officer_id INTEGER NOT NULL,

    status clearance_status
    DEFAULT 'PENDING',

    review TEXT,

    reviewed_at TIMESTAMP,

    FOREIGN KEY (request_id)
        REFERENCES clearance_requests(request_id)
        ON DELETE CASCADE,

    FOREIGN KEY (officer_id)
        REFERENCES officers(officer_id),

    -- UNIQUE(request_id, officer_id)
);

