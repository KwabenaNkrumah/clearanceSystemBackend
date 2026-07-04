const pool = require("../config/db");

const getOfficerByUserId = async (userId) => {
  const query = `
        SELECT
            officer_id,
            office_id,
            department_id
        FROM officers
        WHERE user_id = $1
    `;

  const result = await pool.query(query, [userId]);

  return result.rows[0];
};

const getAssignedRequests = async (officerId) => {
  const query = `
        SELECT
            cr.review_id,
            cr.status,
            cr.review,
            cr.reviewed_at,

            req.request_id,
            req.date_submitted,

            s.student_id,
            s.index_number AS student_index_number,
            s.programme AS student_programme,
            s.level AS student_level,
            s.department_id,

            u.full_name AS student_fullname,

            d.department_name

        FROM clearance_reviews cr

        JOIN clearance_requests req
            ON cr.request_id = req.request_id

        JOIN students s
            ON req.student_id = s.student_id

        JOIN users u
            ON u.user_id = s.user_id
            
        JOIN departments d
            ON s.department_id = d.department_id

        WHERE cr.officer_id = $1

        ORDER BY req.date_submitted DESC
    `;

  const result = await pool.query(query, [officerId]);

  return result.rows;
};

const getReviewById = async (reviewId, officerId) => {
  const query = `
        SELECT *
        FROM clearance_reviews
        WHERE review_id = $1
        AND officer_id = $2
    `;

  const result = await pool.query(query, [reviewId, officerId]);

  return result.rows[0];
};

const updateReview = async (reviewId, status, remarks = null) => {
  const query = `
  UPDATE clearance_reviews
  SET
  status = $1,
  review = $2,
  reviewed_at = CURRENT_TIMESTAMP
  WHERE review_id = $3
  RETURNING *
  `;

  status = status.toUpperCase();

  const result = await pool.query(query, [status, remarks, reviewId]);
  return result.rows[0];
};

/**
 * Get the request_id associated with a review.
 * This helps us know which clearance request
 * needs its overall status updated.
 */
const getRequestIdFromReview = async (reviewId) => {
  const query = `
        SELECT request_id
        FROM clearance_reviews
        WHERE review_id = $1
    `;

  const result = await pool.query(query, [reviewId]);

  return result.rows[0];
};

/**
 * Retrieve all review records for a clearance request.
 * We use this to determine the student's overall clearance status.
 */
const getReviewsByRequestId = async (requestId) => {
  const query = `
        SELECT status
        FROM clearance_reviews
        WHERE request_id = $1
    `;

  const result = await pool.query(query, [requestId]);

  return result.rows;
};

/**
 * Update the overall status of a clearance request.
 */
const updateOverallStatus = async (requestId, status) => {
  const query = `
        UPDATE clearance_requests
        SET overall_status = $1
        WHERE request_id = $2
    `;

  await pool.query(query, [status, requestId]);
};

module.exports = {
  getOfficerByUserId,
  getAssignedRequests,
  getReviewById,
  updateReview,
  getRequestIdFromReview,
  getReviewsByRequestId,
  updateOverallStatus,
};
