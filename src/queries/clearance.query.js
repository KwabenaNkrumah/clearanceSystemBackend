const pool = require("../config/db");

// Get the logged-in student's details
const findStudentByUserId = async (userId) => {
  const query = `
        SELECT student_id, department_id
        FROM students
        WHERE user_id = $1
    `;

  const result = await pool.query(query, [userId]);
  return result.rows[0];
};

// Check if the student already has a clearance request
const findExistingRequest = async (studentId) => {
  const query = `
        SELECT *
        FROM clearance_requests
        WHERE student_id = $1
    `;

  const result = await pool.query(query, [studentId]);
  return result.rows[0];
};

// Create a clearance request
const createClearanceRequest = async (studentId) => {
  const query = `
        INSERT INTO clearance_requests(student_id)
        VALUES($1)
        RETURNING *
    `;

  const result = await pool.query(query, [studentId]);
  return result.rows[0];
};

// Get all officers who should review the request
const getReviewOfficers = async (departmentId) => {
  const query = `
        SELECT officer_id
        FROM officers
        WHERE department_id IS NULL
           OR department_id = $1
    `;

  const result = await pool.query(query, [departmentId]);
  return result.rows;
};

// Create one review record
const createReview = async (requestId, officerId) => {
  const query = `
        INSERT INTO clearance_reviews(request_id, officer_id)
        VALUES($1,$2)
    `;

  await pool.query(query, [requestId, officerId]);
};

// Get reviews for an existing request
const getRequestReviews = async (requestId) => {
  const query = `
        SELECT
            u.full_name,
            of.office_name,
            d.department_name,
            cr.status,
            cr.review,
            cr.reviewed_at
        FROM clearance_reviews cr
        JOIN officers o
            ON cr.officer_id = o.officer_id
        JOIN users u
            ON o.user_id = u.user_id
        JOIN offices of
            ON o.office_id = of.office_id
        LEFT JOIN departments d
            ON o.department_id = d.department_id
        WHERE cr.request_id = $1
    `;

  const result = await pool.query(query, [requestId]);
  return result.rows;
};

module.exports = {
  findStudentByUserId,
  findExistingRequest,
  createClearanceRequest,
  getReviewOfficers,
  createReview,
  getRequestReviews,
};
