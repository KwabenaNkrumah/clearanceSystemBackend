const pool = require("../config/db");

const findStudentProfile = async (userId) => {
  const query = `SELECT
                      s.student_id,
                      s.index_number,
                      s.programme,
                      s.level,
                      d.department_name,
                      u.full_name
                   FROM students s JOIN departments d
                   ON s.department_id = d.department_id
                   JOIN users u ON u.user_id = s.user_Id
                   Where s.user_id = $1`;

  const result = await pool.query(query, [userId]);

  return result.rows[0];
};

module.exports = {
  findStudentProfile,
};
