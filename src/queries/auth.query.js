const pool = require("../config/db");

const findByIndexNumber = async function (indexNumber) {
  const query = `SELECT u.user_id,u.password,u.role,
        s.student_id,u.full_name,s.index_number
        FROM users u INNER JOIN students s ON u.user_id = s.user_id
        WHERE s.index_number = $1`;

  const result = await pool.query(query, [indexNumber]);
  return result.rows[0];
};

const findByEmail = async function (email) {
  const query = `
        SELECT u.user_id,u.password,u.role,
               u.full_name,o.email,o.officer_id,o.department_id,o.office_id
        FROM users u INNER JOIN officers o ON u.user_id = o.user_id
        WHERE o.email = $1
        `;

  const result = await pool.query(query, [email]);
  return result.rows[0];
};

module.exports = {
  findByEmail,
  findByIndexNumber,
};
